// Icon requests from the form at /request/. Newest first in the Redis list "requests"; read them in
// the Upstash data browser. Nothing here gives them back to the public.
//   POST /api/requests {"icon", "idea", "site": "instagram" | "github", "name"}
import { answer, guarded, listed, redis, sentBy, tooOften } from "./_redis.js";

const line = (v, most) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, most) : "");
const NAMES = { instagram: /^[a-z0-9._]{1,30}$/i, github: /^[a-z0-9-]{1,39}$/i };
const wrong = (field, error) => answer({ field, error }, 400);

export const POST = guarded(async (request) => {
  const sent = await sentBy(request, 8000);
  if (sent instanceof Response) return sent;
  if (sent.website) return answer({ ok: true }); // a field people cannot see: only a robot fills it in
  const icon = line(sent.icon, 80), idea = typeof sent.idea === "string" ? sent.idea.trim().slice(0, 600) : "";
  if (icon.length < 2) return wrong("icon", "Say which icon you want.");
  if (idea.length < 5) return wrong("idea", "Add a few words about how it should look.");
  // "@name" and "https://github.com/name" both become "name".
  const name = line(sent.name, 200).replace(/^https?:\/\/(www\.)?(instagram|github)\.com\//i, "").replace(/^@/, "").replace(/[/?].*$/, "");
  const site = Object.hasOwn(NAMES, sent.site) ? sent.site : "instagram";
  if (name && !NAMES[site].test(name)) return wrong("name", `That does not look like a name on ${site === "github" ? "GitHub" : "Instagram"}.`);
  if (await tooOften(request, "requests", 5, 3600)) return answer({ error: "That is a lot of requests. Try again in an hour." }, 429);
  const key = listed("requests");
  await redis(["LPUSH", key, JSON.stringify({ icon, idea, from: name ? `https://${site}.com/${name}` : "", at: new Date().toISOString() })], ["LTRIM", key, 0, 1999]);
  return answer({ ok: true });
});
