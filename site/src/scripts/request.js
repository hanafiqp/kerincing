// The request form. The empty card on the string takes the name of the icon as it is typed.
import { Voice } from "../../../studio/audio.js";
import { canRing, onSound, radios } from "./shared.js";
import { calm } from "./string.js";

const $ = (id) => document.getElementById(id), form = $("form"), card = document.querySelector(".wish");
let site = "instagram";
const show = radios($("site"), (v) => { site = v; });
const swing = (deg, ms = 1400) => { if (!calm.matches) card.animate([0, 1, -0.7, 0.45, -0.25, 0.1, 0].map((k) => ({ transform: `rotate(${k * deg}deg)` })), { duration: ms, easing: "ease-in-out" }); };
const ring = (...notes) => { if (canRing()) { const v = new Voice(-0.4, undefined, undefined, 0.6); notes.forEach((f, i) => v.strike(i * 0.09, f, 0.7, "bell", { gain: 0.25 })); } };

const named = () => { $("wish").textContent = $("icon").value.trim() || "?"; };
$("icon").addEventListener("input", () => { named(); swing(3, 700); });
const wrong = (field, text) => { $(`e-${field}`).textContent = text; if (field !== "all") $(field).setAttribute("aria-invalid", String(Boolean(text))); };
for (const f of ["icon", "idea", "name"]) $(f).addEventListener("input", () => wrong(f, ""));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  for (const f of ["icon", "idea", "name", "all"]) wrong(f, "");
  const say = (field, text) => { wrong(field, text); $(field)?.focus(); swing(-5); };
  const data = { ...Object.fromEntries(new FormData(form)), site };
  if (data.idea.trim().length < 5) say("idea", "Add a few words about how it should look.");
  if (data.icon.trim().length < 2) say("icon", "Say which icon you want.");
  if (form.querySelector("[aria-invalid=true]")) return;
  $("send").disabled = true;
  try {
    const r = await fetch("/api/requests", { method: "POST", body: JSON.stringify(data) }), back = await r.json().catch(() => ({}));
    if (!r.ok) return say(back.field ?? "all", back.field || r.status === 429 ? back.error : "It did not send. Your text is still here, so try again in a minute.");
    $("what").textContent = data.icon.trim();
    form.hidden = true;
    $("sent").hidden = false;
    $("sent").focus();
    swing(14, 2200);
    onSound(() => ring(1175, 1568, 2093));
  } catch {
    say("all", "It did not send. Check your connection and try again; your text is still here.");
  } finally { $("send").disabled = false; }
});
$("again").addEventListener("click", () => { for (const f of ["icon", "idea"]) $(f).value = ""; named(); $("sent").hidden = true; form.hidden = false; $("icon").focus(); });

show(site);
$("icon").value = (new URL(location.href).searchParams.get("icon") ?? "").slice(0, 80); // from a search without results
named();
swing(8, 2000);
