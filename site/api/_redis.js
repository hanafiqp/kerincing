// What the functions here share: the database (Upstash Redis, from the Vercel Marketplace), and a
// limit per visitor. No address is kept, only a one-way code of it for as long as the limit runs.
import { createHash } from "node:crypto";
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL, token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// Previews use lists of their own, so they never touch the real ones.
export const listed = (key) => (process.env.VERCEL_ENV === "production" ? key : `${key}-test`);
export const answer = (body, status = 200, cache = "no-store") => Response.json(body, { status, headers: { "Cache-Control": cache } });

export async function redis(...commands) {
  const r = await fetch(`${url}/pipeline`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(commands), signal: AbortSignal.timeout(4000) });
  if (!r.ok) throw new Error(`Redis answered ${r.status}`);
  return (await r.json()).map((x) => { if (x.error) throw new Error(x.error); return x.result; });
}

export const guarded = (fn) => async (request) => {
  if (!url || !token) return answer({ error: "no database connected" }, 503);
  try { return await fn(request); } catch (e) { console.error(e); return answer({ error: "the database did not answer" }, 502); }
};

// The JSON a page of this site sent, or a Response that says what is wrong with it.
export async function sentBy(request, most) {
  const origin = request.headers.get("origin");
  if (origin && !origin.endsWith(`//${request.headers.get("host")}`)) return answer({ error: "wrong site" }, 403);
  const body = await request.text();
  if (body.length > most) return answer({ error: "too much" }, 413);
  try { return JSON.parse(body) ?? {}; } catch { return answer({ error: "not JSON" }, 400); }
}

// True when this visitor did `what` more than `most` times in `seconds`.
export async function tooOften(request, what, most, seconds) {
  const who = createHash("sha256").update(`${token}${request.headers.get("x-forwarded-for")?.split(",")[0]}`).digest("hex").slice(0, 24), key = `limit:${what}:${who}`;
  const [n] = await redis(["INCR", key], ["EXPIRE", key, seconds, "NX"]);
  return n > most;
}
