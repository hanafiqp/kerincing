import { solid, gloss } from "./kit.js";
const C = { base: "#E94B9C", shade: "#BE2C78", light: "#FFF3E0", reel: "#FFFFFF", tape: "#6B3A55" };
// Audio cassette from the front: shell, cream label with the two reel hubs showing through,
// and the trapezoid tab at the bottom. The reels turn and the tape plays.
const SHELL = "M7.5 9 H40.5 A3.5 3.5 0 0 1 44 12.5 V35.5 A3.5 3.5 0 0 1 40.5 39 H7.5 A3.5 3.5 0 0 1 4 35.5 V12.5 A3.5 3.5 0 0 1 7.5 9 Z";
const LABEL = `x="8" y="12.5" width="32" height="16.5" rx="2"`;
const TAB = "M13 39 L15.5 32 H32.5 L35 39 Z";
// Six-tooth hub, so the turn shows.
const cog = (cx, cy) => {
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const r = i % 2 ? 2.7 : 4.2, a = (i * Math.PI) / 6;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
};
const RL = [16.5, 20.8], RR = [31.5, 20.8];
export default {
  name: "cassette", label: "Cassette", group: "Music", story: "Reels turn, the mixtape plays", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SHELL, C, 1.6)}
  <rect ${LABEL} fill="${C.light}"/>
  <rect class="dt" x="11" y="14.6" width="14" height="1.6" rx=".8" fill="${C.base}" opacity=".6"/>
  <rect class="dt" x="21.5" y="18.5" width="5" height="4.6" rx="1" fill="${C.tape}" opacity=".8"/>
  <path d="${TAB}" fill="${C.shade}"/>
  <circle class="dt" cx="19" cy="35.6" r="1.2" fill="${C.base}"/><circle class="dt" cx="29" cy="35.6" r="1.2" fill="${C.base}"/>
  <g data-part="reelL"><path d="${cog(...RL)}" fill="${C.base}"/><circle cx="${RL[0]}" cy="${RL[1]}" r="1.3" fill="${C.light}"/></g>
  <g data-part="reelR"><path d="${cog(...RR)}" fill="${C.base}"/><circle cx="${RR[0]}" cy="${RR[1]}" r="1.3" fill="${C.light}"/></g>
  ${gloss(8, 10.4, 10)}
</svg>`,
  glyph: `
  <path d="${SHELL}"/><rect class="ko" ${LABEL}/>
  <path class="gap" d="${TAB}"/><path d="${TAB}"/>
  <g data-part="reelL"><path d="${cog(...RL)}"/></g>
  <g data-part="reelR"><path d="${cog(...RR)}"/></g>`,
  line: `
  <path class="s" d="${SHELL}"/><rect class="s lt" ${LABEL}/><path class="s" d="${TAB}"/>
  <g data-part="reelL"><path class="s" d="${cog(...RL)}"/></g>
  <g data-part="reelR"><path class="s" d="${cog(...RR)}"/></g>`,
  parts: { reelL: null, reelR: null },
  motion: [
    { verb: "spin", sfx: "music", part: "reelL", pivot: RL, turns: 2, duration: 1400 },
    { verb: "spin", sfx: "none", part: "reelR", pivot: RR, turns: 2, duration: 1400 },
  ],
  pen: { 0: [40.4, 7.4], 2: "M33.7 35.5 L14.3 35.5" },
};
