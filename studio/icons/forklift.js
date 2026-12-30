// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "forklift", label: "Forklift", group: "Vehicles", story: "Lifts a pallet", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 5,
  glass: { front: ["body"], back: ["fork", "crate", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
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
    </svg>`,
  glyph: `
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
    </g>`,
  line: `
    <g data-part="fork">
    <path class="s ac" d="M30.8 5 Q28.8 5 28.8 7 L28.8 38.8 Q28.8 40.2 30.2 40.2 L42.4 40.2 Q44.4 40.2 44.4 38.2 L44.4 37.8 Q44.4 35.8 42.4 35.8 L34.6 35.8 Q33.2 35.8 33.2 34.4 L33.2 7 Q33.2 5 31.2 5 Z"/>
    </g>
    <g data-part="crate">
    <path class="s ac" d="M36.2 21 H43 A1.8 1.8 0 0 1 44.8 22.8 V32.2 A1.8 1.8 0 0 1 43 34 H36.2 A1.8 1.8 0 0 1 34.4 32.2 V22.8 A1.8 1.8 0 0 1 36.2 21 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 7 H20 L24.6 21 H26 A2 2 0 0 1 28 23 V36 H4 V22 A2 2 0 0 1 6 20 H8 Z"/>
    <path class="s lt" d="M12 11 H17.4 L20.6 21 H12 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M4.2 38.6 A5.4 5.4 0 1 0 15 38.6 A5.4 5.4 0 1 0 4.2 38.6 Z"/>
    <path class="s ac" d="M17.6 38.6 A5.4 5.4 0 1 0 28.4 38.6 A5.4 5.4 0 1 0 17.6 38.6 Z"/>
    </g>`,
  pen: { 0: "M31 5 L31 38 L44.4 38", 2: [17.6, 7] },
  parts: { fork: null, crate: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "crate", by: [0, -5], hold: 160, sfx: "motor" },
    { verb: "slide", part: "body", by: [0, -1], hold: 50, sfx: "none" },
  ],
};
