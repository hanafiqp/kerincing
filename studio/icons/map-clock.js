// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-clock", label: "Map clock", group: "Places on the map", story: "Map flutters, hands tick", color: "#F6A24A", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [3.2, 6.3], 3: [15.8, 6.4] },
  parts: { base: null, flap: "base", pin: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
