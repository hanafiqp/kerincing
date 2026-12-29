// How many times each icon has been played: every press by every visitor, added together.
//   GET  /api/plays                {"bell": 12, ...}
//   POST /api/plays {"bell": 2}    adds to the totals
import { all } from "../../studio/icons/index.js";
import { answer, guarded, listed, redis, sentBy, tooOften } from "./_redis.js";

const names = new Set(all.map((i) => i.name)), key = listed("plays");
const MOST = 50; // per icon in one post

export const GET = guarded(async () => {
  const [flat] = await redis(["HGETALL", key]), counts = {};
  for (let i = 0; i < flat.length; i += 2) counts[flat[i]] = Number(flat[i + 1]);
  // Vercel keeps the answer for a moment, so many visitors cost one read.
  return answer(counts, 200, "public, max-age=0, s-maxage=15");
});

export const POST = guarded(async (request) => {
  const sent = await sentBy(request, 4000);
  if (sent instanceof Response) return sent;
  const adds = Object.entries(sent).filter(([name, n]) => names.has(name) && Number.isInteger(n) && n > 0).slice(0, 50);
  if (!adds.length) return answer({ error: "nothing to count" }, 400);
  if (await tooOften(request, "plays", 20, 60)) return answer({ error: "slow down" }, 429);
  await redis(...adds.map(([name, n]) => ["HINCRBY", key, name, Math.min(n, MOST)]));
  return answer({ ok: true });
});
