// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "forklift-warning", label: "Forklift warning", group: "Stock & transport actions", story: "Forks lift, warning wobbles", color: "#FFBE2E", accent: "#FF5263", accent2: "#7C8DB5",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="fork">
    <path class="sh" d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="crate">
    <path class="sh" d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z" fill="#C98A3A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z" fill="#FFBE2E"/>
    <path d="M12 11 H17.4 L20.6 21 H12 Z" fill="#fff1d1"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z" fill="#7A88B8"/>
    <path class="sh" d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z" fill="#7A88B8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="fork">
    <path class="gap" d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z"/>
    <path d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z"/>
    </g>
    <g data-part="crate">
    <path class="gap" d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z"/>
    <path d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z"/>
    <path d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z"/>
    <path class="ko" d="M12 11 H17.4 L20.6 21 H12 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z"/>
    <path d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z"/>
    <path class="gap" d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z"/>
    <path d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="fork">
    <path class="s a2" d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z"/>
    </g>
    <g data-part="crate">
    <path class="s a2" d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z"/>
    <path class="s lt" d="M12 11 H17.4 L20.6 21 H12 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s a2" d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z"/>
    <path class="s a2" d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 0: "M31 5 L31 38 L44.4 38", 2: [17.6, 7] },
  parts: { base: null, fork: "base", crate: "base", body: "base", wheels: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
