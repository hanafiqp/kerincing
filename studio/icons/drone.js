import { gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563C9", light: "#DCEAFF", accent: "#FFC940", accentShade: "#D99A1A" };
// Seen from above: an X frame under a square body, a propeller blade on each arm end.
const ARM = (a) => `x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(${a} 24 24)"`;
const BODY = `x="14.5" y="14.5" width="19" height="19" rx="5.5"`;
const HUBS = { prop1: [12, 12, -45], prop2: [36, 12, 45], prop3: [12, 36, 45], prop4: [36, 36, -45] };
const blade = (name, attrs, gap = "") => {
  const [x, y, a] = HUBS[name];
  const e = (cls) => `<ellipse${cls} cx="${x}" cy="${y}" rx="8.5" ry="3" transform="rotate(${a} ${x} ${y})"/>`;
  return `<g data-part="${name}">${gap ? e(' class="gap"') : ""}${e(attrs)}</g>`;
};
const props = (attrs, gap) => Object.keys(HUBS).map((n) => blade(n, attrs, gap)).join("");
export default {
  name: "drone", label: "Drone", group: "Devices", story: "Rotors whirl, drone lifts and hovers", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="drone">
    <rect ${ARM(45)} fill="${C.shade}"/><rect ${ARM(-45)} fill="${C.shade}"/>
    <rect class="sh" ${BODY} fill="${C.shade}" transform="translate(0 1.6)"/><rect ${BODY} fill="${C.base}"/>
    <circle cx="24" cy="24" r="4" fill="${C.light}"/>
    ${gloss(18, 16.6, 7)}
    ${Object.keys(HUBS).map((n) => {
      const [x, y, a] = HUBS[n];
      return `<g data-part="${n}"><ellipse cx="${x}" cy="${y}" rx="8.5" ry="3" fill="${C.accent}" transform="rotate(${a} ${x} ${y})"/><circle class="dt" cx="${x}" cy="${y}" r="1.8" fill="${C.accentShade}"/></g>`;
    }).join("")}
  </g>
</svg>`,
  glyph: `
  <g data-part="drone">
    <rect ${ARM(45)}/><rect ${ARM(-45)}/><rect ${BODY}/><circle class="ko" cx="24" cy="24" r="4"/>
    ${props("", true)}
  </g>`,
  line: `
  <g data-part="drone">
    <rect class="s" ${ARM(45)}/><rect class="s" ${ARM(-45)}/>
    <rect class="s" ${BODY}/><circle class="s lt" cx="24" cy="24" r="4"/>
    ${props(' class="s ac"')}
  </g>`,
  parts: { drone: null, prop1: "drone", prop2: "drone", prop3: "drone", prop4: "drone" },
  motion: [
    { verb: "spin", sfx: "rotor", part: "prop1", pivot: [12, 12], turns: 3, duration: 1300 },
    { verb: "spin", part: "prop2", pivot: [36, 12], turns: 3, dir: -1, duration: 1300, sound: "none" },
    { verb: "spin", part: "prop3", pivot: [12, 36], turns: 3, dir: -1, duration: 1300, sound: "none" },
    { verb: "spin", part: "prop4", pivot: [36, 36], turns: 3, duration: 1300, sound: "none" },
    { verb: "slide", part: "drone", by: [0, -2.5], hold: 800, material: "none", delay: 150 },
  ],
  pen: { 0: "M39.7 24 L8.3 24", 1: "M39.7 24 L8.3 24", 2: [18.2, 5.6], 4: "M19.2 11.95 L4.8 11.95", 5: "M43.2 11.95 L28.8 11.95", 6: "M19.2 35.95 L4.8 35.95", 7: "M43.2 35.95 L28.8 35.95" },
};
