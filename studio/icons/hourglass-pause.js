// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hourglass-pause", label: "Hourglass pause", group: "Desk & paper actions", story: "Sand runs, bars press in", color: "#C77D3A", accent: "#5B7CFF",
  body: "glass", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hourglass">
    <rect class="dt" x="11.5" y="9" width="2.5" height="30" rx="1.25" fill="#C77D3A"/>
    <rect class="dt" x="34" y="9" width="2.5" height="30" rx="1.25" fill="#C77D3A"/>
    <path d="M15 10.5 H33 C33 17.5 26.6 20.5 26 24 C26.6 27.5 33 30.5 33 37.5 H15 C15 30.5 21.4 27.5 22 24 C21.4 20.5 15 17.5 15 10.5 Z" fill="#EAF4F8"/>
    <path d="M17.8 14 H30.2 C29.7 18 26 20.5 24 22.3 C22 20.5 18.3 18 17.8 14 Z" fill="#F2BE5C"/>
    <path d="M18 36.5 C19 33 21.2 31.5 24 31.5 C26.8 31.5 29 33 30 36.5 Z" fill="#F2BE5C"/>
    <rect data-part="stream" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" fill="#F2BE5C" opacity="0"/>
    <path class="hl" d="M17.5 13.5 C17.8 16 19 17.5 20.5 18.8" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.8" stroke-linecap="round"/>
    <path class="sh" d="M12 5 H36 A2.75 2.75 0 0 1 36 10.5 H12 A2.75 2.75 0 0 1 12 5 Z" fill="#96592A" transform="translate(0 1.5)"/>
    <path d="M12 5 H36 A2.75 2.75 0 0 1 36 10.5 H12 A2.75 2.75 0 0 1 12 5 Z" fill="#C77D3A"/>
    <path class="sh" d="M12 37.5 H36 A2.75 2.75 0 0 1 36 43 H12 A2.75 2.75 0 0 1 12 37.5 Z" fill="#96592A" transform="translate(0 1.5)"/>
    <path d="M12 37.5 H36 A2.75 2.75 0 0 1 36 43 H12 A2.75 2.75 0 0 1 12 37.5 Z" fill="#C77D3A"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z" fill="#fff"/>
    <path d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="hourglass">
    <path d="M15 10.5 H33 C33 17.5 26.6 20.5 26 24 C26.6 27.5 33 30.5 33 37.5 H15 C15 30.5 21.4 27.5 22 24 C21.4 20.5 15 17.5 15 10.5 Z"/>
    <path class="ko" d="M17.8 14 H30.2 C29.7 18 26 20.5 24 22.3 C22 20.5 18.3 18 17.8 14 Z"/>
    <path class="ko" d="M18 36.5 C19 33 21.2 31.5 24 31.5 C26.8 31.5 29 33 30 36.5 Z"/>
    <rect data-part="stream" class="lit" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" opacity="0"/>
    <path class="gap" d="M12 5 H36 A2.75 2.75 0 0 1 36 10.5 H12 A2.75 2.75 0 0 1 12 5 Z"/>
    <path d="M12 5 H36 A2.75 2.75 0 0 1 36 10.5 H12 A2.75 2.75 0 0 1 12 5 Z"/>
    <path class="gap" d="M12 37.5 H36 A2.75 2.75 0 0 1 36 43 H12 A2.75 2.75 0 0 1 12 37.5 Z"/>
    <path d="M12 37.5 H36 A2.75 2.75 0 0 1 36 43 H12 A2.75 2.75 0 0 1 12 37.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="ko" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="hourglass">
    <path class="s lt" d="M13.5 10.5 H34.5 C34.5 17.5 28 20.5 27.5 24 C28 27.5 34.5 30.5 34.5 37.5 H13.5 C13.5 30.5 20 27.5 20.5 24 C20 20.5 13.5 17.5 13.5 10.5 Z"/>
    <path class="s" d="M17.18 19 C18.19 20.2 19.19 21.26 19.83 22.3 H28.17 C28.81 21.26 29.81 20.2 30.82 19 Z"/>
    <path class="s" d="M14.28 33.5 C13.8 34.68 13.5 36 13.5 37.5 H34.5 C34.5 36 34.2 34.68 33.72 33.5 C31.72 31.3 26 31 24 31 C22 31 16.28 31.3 14.28 33.5 Z"/>
    <rect data-part="stream" class="lit" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" opacity="0"/>
    <path class="s" d="M14 4 H34 A3.5 3.5 0 0 1 34 11 H14 A3.5 3.5 0 0 1 14 4 Z"/>
    <path class="s" d="M14 37 H34 A3.5 3.5 0 0 1 34 44 H14 A3.5 3.5 0 0 1 14 37 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="s lt" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
    </g>`,
  pen: { 1: "M29.52 20.65 L18.48 20.65", 2: "M33.57 35.51 L30.42 34.88 Q28.31 34.46 26.15 34.36 Q24 34.25 21.85 34.36 Q19.69 34.46 17.58 34.88 L14.43 35.51", 4: "M36.2 7.5 L11.8 7.5", 5: "M36.2 40.5 L11.8 40.5", 6: [46.4, 6.2] },
  parts: { base: null, hourglass: "base", stream: "hourglass", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "countdown", part: "base" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
