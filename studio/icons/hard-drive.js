import { solid, gloss } from "./kit.js";
const C = { base: "#A78BFA", shade: "#7C5CD6", light: "#EFE8FF", accent: "#FFC94D", accentShade: "#D99A1A" };
// An open hard drive: a big cream platter on top, the read arm swinging over it from its pivot below.
const BODY = "M12 4 H36 A4 4 0 0 1 40 8 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z";
const PLATTER = `cx="24" cy="20" r="12.5"`;
const HUB = `cx="24" cy="20" r="3.2"`;
// Off-centre glint on the platter, so the turn shows.
const GLINT = "M16.5 17.3 A8 8 0 0 1 21.3 12.5";
const ARM = `x="19.7" y="28.95" width="18.1" height="4.6" rx="2.3" transform="rotate(62.53 28.75 31.25)"`;
const PIVOT = `cx="32" cy="37.5" r="3.3"`;
export default {
  name: "hard-drive", label: "Hard drive", group: "Devices", story: "Platter whirs, arm seeks with clicks", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <circle class="dt" cx="12.5" cy="39.5" r="1.4" fill="${C.shade}"/><circle class="dt" cx="35.5" cy="8.5" r="1.4" fill="${C.shade}"/>
  <g data-part="platter">
    <circle ${PLATTER} fill="${C.light}"/>
    <path d="${GLINT}" fill="none" stroke="${C.base}" stroke-width="2.2" stroke-linecap="round"/>
    <circle ${HUB} fill="${C.shade}"/></g>
  <g data-part="arm">
    <rect ${ARM} fill="${C.accent}"/><circle ${PIVOT} fill="${C.accent}"/><circle class="dt" cx="32" cy="37.5" r="1.3" fill="${C.accentShade}"/></g>
  ${gloss(11, 5.6, 6)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <circle class="ko dt" cx="12.5" cy="39.5" r="1.4"/><circle class="ko dt" cx="35.5" cy="8.5" r="1.4"/>
  <g data-part="platter"><circle class="ko" ${PLATTER}/>
    <path d="M15.6 17 A9 9 0 0 1 21 11.6 L21.6 13.9 A6.8 6.8 0 0 0 17.9 17.6 Z"/><circle ${HUB}/></g>
  <g data-part="arm"><rect class="gap" ${ARM}/><circle class="gap" ${PIVOT}/><rect ${ARM}/><circle ${PIVOT}/><circle class="ko dt" cx="32" cy="37.5" r="1.2"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <circle class="dot dt" cx="12.5" cy="39.5" r="1.2"/>
  <g data-part="platter"><circle class="s lt" ${PLATTER}/><path d="${GLINT}"/><circle class="s" ${HUB}/></g>
  <g data-part="arm"><rect class="s ac" ${ARM}/><circle class="s ac" ${PIVOT}/></g>`,
  parts: { platter: null, arm: null },
  motion: [
    { verb: "spin", part: "platter", pivot: [24, 20], turns: 2, duration: 1100 },
    { verb: "ring", part: "arm", pivot: [32, 37.5], style: "swing", amp: 12, cycles: 2, tone: "tick", delay: 200 },
  ],
  pen: { 0: [32, 7.4], 5: "M36.5 31.25 L21 31.25" },
};
