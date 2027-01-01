// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "forklift-clock", label: "Forklift clock", group: "Stock & transport actions", story: "Forks lift, hands tick", color: "#FFBE2E", accent: "#B98CFF", accent2: "#7C8DB5",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M31 5 L31 38 L44.4 38", 2: [17.6, 7], 6: [10.4, 6.2] },
  parts: { base: null, fork: "base", crate: "base", body: "base", wheels: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
