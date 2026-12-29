// How many visitors have played each icon, everyone together. One visitor counts once per icon:
// the browser remembers what it has sent (src/scripts/plays.js).
//   GET  /api/plays                    {"bell": 12, ...}
//   POST /api/plays ["bell", "cat"]    one more visitor for each of these
// The numbers live in one Redis hash (Upstash, from the Vercel Marketplace). No cookies, and no
// address is kept: a one-way code of it limits how often one visitor can add, for a minute.
import { createHash } from "node:crypto";
import { all } from "../../studio/icons/index.js";

const names = new Set(all.map((i) => i.name));
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL, token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const live = process.env.VERCEL_ENV === "production", key = live ? "visitors" : "visitors-test"; // previews do not touch the real numbers
const POSTS = 20; // a minute from one address

const answer = (body, status = 200, cache = "no-store") => Response.json(body, { status, headers: { "Cache-Control": cache } });
async function redis(...commands) {
  const r = await fetch(`${url}/pipeline`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(commands), signal: AbortSignal.timeout(4000) });
  if (!r.ok) throw new Error(`Redis answered ${r.status}`);
  return (await r.json()).map((x) => { if (x.error) throw new Error(x.error); return x.result; });
}
const guarded = (fn) => async (request) => {
  if (!url || !token) return answer({ error: "no database connected" }, 503);
  try { return await fn(request); } catch (e) { console.error(e); return answer({ error: "the counts are not available" }, 502); }
};

export const GET = guarded(async () => {
  const [flat] = await redis(["HGETALL", key]), counts = {};
  for (let i = 0; i < flat.length; i += 2) counts[flat[i]] = Number(flat[i + 1]);
  // Vercel keeps the answer for a moment, so many visitors cost one read.
  return answer(counts, 200, "public, max-age=0, s-maxage=15");
});

export const POST = guarded(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return answer({ error: "wrong site" }, 403);
  const body = await request.text();
  if (body.length > 4000) return answer({ error: "too much" }, 413);
  let sent;
  try { sent = JSON.parse(body); } catch { return answer({ error: "not JSON" }, 400); }
  const played = Array.isArray(sent) ? [...new Set(sent)].filter((name) => names.has(name)).slice(0, 50) : [];
  if (!played.length) return answer({ error: "nothing to count" }, 400);
  const who = createHash("sha256").update(`${token}${request.headers.get("x-forwarded-for")?.split(",")[0]}`).digest("hex").slice(0, 24);
  const [posts] = await redis(["INCR", `limit:${who}`], ["EXPIRE", `limit:${who}`, 60]);
  if (posts > POSTS) return answer({ error: "slow down" }, 429);
  await redis(...played.map((name) => ["HINCRBY", key, name, 1]));
  return answer({ ok: true });
});
