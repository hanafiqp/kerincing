// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "planet-mercury", label: "Planet mercury", group: "Space", story: "Small and quick, spins once", color: "#A79C94",
  body: "stone", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#80797a" transform="translate(0 1.6)"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z" fill="#A79C94"/>
    <circle cx="17" cy="17" r="3.4" fill="#80797a"/>
    <circle cx="30" cy="21" r="2.4" fill="#80797a"/>
    <circle cx="20" cy="31" r="2.8" fill="#80797a"/>
    <circle cx="32" cy="32" r="2" fill="#80797a"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <path d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <circle class="ko" cx="17" cy="17" r="3.4"/>
    <circle class="ko" cx="30" cy="21" r="2.4"/>
    <circle class="ko" cx="20" cy="31" r="2.8"/>
    <circle class="ko" cx="32" cy="32" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M4.4 24 A19.6 19.6 0 1 0 43.6 24 A19.6 19.6 0 1 0 4.4 24 Z"/>
    <circle class="dot" cx="17" cy="17" r="2.89"/>
    <circle class="dot" cx="30" cy="21" r="2.04"/>
    <circle class="dot" cx="20" cy="31" r="2.38"/>
    <circle class="dot" cx="32" cy="32" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [69.2, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 520, sfx: "whistle" },
  ],
};
