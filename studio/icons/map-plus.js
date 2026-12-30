// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-plus", label: "Map plus", group: "Basic places & time", story: "Map flutters, plus spins in", color: "#F6A24A", accent: "#5B7CFF",
  body: "paper", size: 1.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M4 12.2 A2 2 0 0 1 5.5 10.3 L17 7 V38 L6.5 41 A2 2 0 0 1 4 39 Z" fill="#F6A24A"/>
    <path d="M17 7 L31 10 V41 L17 38 Z" fill="#D98226"/>
    <path class="dt" d="M11 30 C16 34 20 24 25 27 C29 29.5 30 33 34 30" fill="none" stroke="#FFF1DC" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2.2"/>
    <g data-part="flap">
    <path d="M31 10 L42.5 7.1 A1.2 1.2 0 0 1 44 8.3 V36.5 A2 2 0 0 1 42.5 38.4 L31 41 Z" fill="#F6A24A"/>
    <path class="dt" d="M34 30 C37 28 38 22 41 20" fill="none" stroke="#FFF1DC" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2.2"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z" fill="#B8283E" transform="translate(0 1.2)"/>
    <path d="M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z" fill="#E8435A"/>
    <circle cx="11" cy="18" r="1.8" fill="#FFF1DC"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M4 12.2 A2 2 0 0 1 5.5 10.3 L17 7 V38 L6.5 41 A2 2 0 0 1 4 39 Z"/>
    <path class="gap" d="M17 7 L31 10 V41 L17 38 Z"/>
    <path class="t2" d="M17 7 L31 10 V41 L17 38 Z"/>
    <circle class="ko dt" cx="13" cy="31" r=".9"/>
    <circle class="ko dt" cx="17.5" cy="30.5" r=".9"/>
    <circle class="ko dt" cx="22" cy="27" r=".9"/>
    <circle class="ko dt" cx="27" cy="27.5" r=".9"/>
    <circle class="ko dt" cx="31.5" cy="31.5" r=".9"/>
    <g data-part="flap">
    <path class="gap" d="M31 10 L42.5 7.1 A1.2 1.2 0 0 1 44 8.3 V36.5 A2 2 0 0 1 42.5 38.4 L31 41 Z"/>
    <path d="M31 10 L42.5 7.1 A1.2 1.2 0 0 1 44 8.3 V36.5 A2 2 0 0 1 42.5 38.4 L31 41 Z"/>
    <circle class="ko dt" cx="35.5" cy="29.5" r=".9"/>
    <circle class="ko dt" cx="38.5" cy="25" r=".9"/>
    <circle class="ko dt" cx="41" cy="20.5" r=".9"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z"/>
    <path d="M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z"/>
    <circle class="ko" cx="11" cy="18" r="1.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M4 12.2 A2 2 0 0 1 5.5 10.3 L17 7 V38 L6.5 41 A2 2 0 0 1 4 39 Z"/>
    <path class="s" d="M17 7 L31 10 V41 L17 38 Z"/>
    <path class="dt" d="M17 31 C20 26 24 25.5 28 29"/>
    <g data-part="flap">
    <path class="s lt" d="M31 10 L42.5 7.1 A1.2 1.2 0 0 1 44 8.3 V36.5 A2 2 0 0 1 42.5 38.4 L31 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M11 13 A5 5 0 0 1 16 18 C16 21.5 11 26 11 26 C11 26 6 21.5 6 18 A5 5 0 0 1 11 13 Z"/>
    <circle class="dot" cx="11" cy="18" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [3.2, 6.3], 3: [15.8, 6.4] },
  parts: { base: null, flap: "base", pin: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "touch", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
