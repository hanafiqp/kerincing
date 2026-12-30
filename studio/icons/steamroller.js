// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "steamroller", label: "Steamroller", group: "Vehicles", story: "Flattens the road", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 9,
  glass: { front: ["body"], back: ["drum", "wheel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="drum">
    <path class="sh" d="M24 33 A10.6 10.6 0 1 0 45.2 33 A10.6 10.6 0 1 0 24 33 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24 33 A10.6 10.6 0 1 0 45.2 33 A10.6 10.6 0 1 0 24 33 Z" fill="#7C8DB5"/>
    <circle cx="34.6" cy="33" r="3" fill="#fff"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M7 6 H26 A2 2 0 0 1 27.4 9.4 L25.6 11 V19 H34 A2.4 2.4 0 0 1 36.4 21.4 V24 C28 24 23 29 22.6 35 H4 V21 A2 2 0 0 1 6 19 H8 V11 L5.8 9.4 A2 2 0 0 1 7 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7 6 H26 A2 2 0 0 1 27.4 9.4 L25.6 11 V19 H34 A2.4 2.4 0 0 1 36.4 21.4 V24 C28 24 23 29 22.6 35 H4 V21 A2 2 0 0 1 6 19 H8 V11 L5.8 9.4 A2 2 0 0 1 7 6 Z" fill="#FFBE2E"/>
    <path d="M12.8 11 H20.6 A0.8 0.8 0 0 1 21.4 11.8 V18.2 A0.8 0.8 0 0 1 20.6 19 H12.8 A0.8 0.8 0 0 1 12 18.2 V11.8 A0.8 0.8 0 0 1 12.8 11 Z" fill="#fff1d1"/>
    </g>
    <g data-part="wheel">
    <path class="sh" d="M4 36.4 A7 7 0 1 0 18 36.4 A7 7 0 1 0 4 36.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M4 36.4 A7 7 0 1 0 18 36.4 A7 7 0 1 0 4 36.4 Z" fill="#7A88B8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="drum">
    <path class="gap" d="M24 33 A10.6 10.6 0 1 0 45.2 33 A10.6 10.6 0 1 0 24 33 Z"/>
    <path d="M24 33 A10.6 10.6 0 1 0 45.2 33 A10.6 10.6 0 1 0 24 33 Z"/>
    <circle class="ko" cx="34.6" cy="33" r="3"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M7 6 H26 A2 2 0 0 1 27.4 9.4 L25.6 11 V19 H34 A2.4 2.4 0 0 1 36.4 21.4 V24 C28 24 23 29 22.6 35 H4 V21 A2 2 0 0 1 6 19 H8 V11 L5.8 9.4 A2 2 0 0 1 7 6 Z"/>
    <path d="M7 6 H26 A2 2 0 0 1 27.4 9.4 L25.6 11 V19 H34 A2.4 2.4 0 0 1 36.4 21.4 V24 C28 24 23 29 22.6 35 H4 V21 A2 2 0 0 1 6 19 H8 V11 L5.8 9.4 A2 2 0 0 1 7 6 Z"/>
    <path class="ko" d="M12.8 11 H20.6 A0.8 0.8 0 0 1 21.4 11.8 V18.2 A0.8 0.8 0 0 1 20.6 19 H12.8 A0.8 0.8 0 0 1 12 18.2 V11.8 A0.8 0.8 0 0 1 12.8 11 Z"/>
    </g>
    <g data-part="wheel">
    <path class="gap" d="M4 36.4 A7 7 0 1 0 18 36.4 A7 7 0 1 0 4 36.4 Z"/>
    <path d="M4 36.4 A7 7 0 1 0 18 36.4 A7 7 0 1 0 4 36.4 Z"/>
    </g>`,
  line: `
    <g data-part="drum">
    <path class="s ac" d="M24 33 A10.6 10.6 0 1 0 45.2 33 A10.6 10.6 0 1 0 24 33 Z"/>
    <circle class="dot" cx="34.6" cy="33" r="2.55"/>
    </g>
    <g data-part="body">
    <path class="s" d="M7 6 H26 A2 2 0 0 1 27.4 9.4 L25.6 11 V19 H34 A2.4 2.4 0 0 1 36.4 21.4 V24 C28 24 23 29 22.6 35 H4 V21 A2 2 0 0 1 6 19 H8 V11 L5.8 9.4 A2 2 0 0 1 7 6 Z"/>
    <path class="s lt" d="M12.8 11 H20.6 A0.8 0.8 0 0 1 21.4 11.8 V18.2 A0.8 0.8 0 0 1 20.6 19 H12.8 A0.8 0.8 0 0 1 12 18.2 V11.8 A0.8 0.8 0 0 1 12.8 11 Z"/>
    </g>
    <g data-part="wheel">
    <path class="s ac" d="M4 36.4 A7 7 0 1 0 18 36.4 A7 7 0 1 0 4 36.4 Z"/>
    </g>`,
  pen: { 0: [33.8, 6.2], 2: [9.8, 7.4] },
  parts: { drum: null, body: null, wheel: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "motor" },
    { verb: "slide", part: "drum", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "wheel", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
