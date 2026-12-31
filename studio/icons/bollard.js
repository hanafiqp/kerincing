// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bollard", label: "Bollard", group: "Street", story: "No cars past here", color: "#FF8A3D", accent: "#7C8DB5",
  body: "metal", size: 1.4,
  glass: { front: ["post"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12.4 38 H35.6 A2.4 2.4 0 0 1 38 40.4 V42 A2.4 2.4 0 0 1 35.6 44.4 H12.4 A2.4 2.4 0 0 1 10 42 V40.4 A2.4 2.4 0 0 1 12.4 38 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12.4 38 H35.6 A2.4 2.4 0 0 1 38 40.4 V42 A2.4 2.4 0 0 1 35.6 44.4 H12.4 A2.4 2.4 0 0 1 10 42 V40.4 A2.4 2.4 0 0 1 12.4 38 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="post">
    <path class="sh" d="M15 39 V13 A9 9 0 0 1 33 13 V39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15 39 V13 A9 9 0 0 1 33 13 V39 Z" fill="#FF8A3D"/>
    <path d="M15.8 17 H32.2 A0.8 0.8 0 0 1 33 17.8 V22.2 A0.8 0.8 0 0 1 32.2 23 H15.8 A0.8 0.8 0 0 1 15 22.2 V17.8 A0.8 0.8 0 0 1 15.8 17 Z" fill="#ffe5d4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M12.4 38 H35.6 A2.4 2.4 0 0 1 38 40.4 V42 A2.4 2.4 0 0 1 35.6 44.4 H12.4 A2.4 2.4 0 0 1 10 42 V40.4 A2.4 2.4 0 0 1 12.4 38 Z"/>
    <path d="M12.4 38 H35.6 A2.4 2.4 0 0 1 38 40.4 V42 A2.4 2.4 0 0 1 35.6 44.4 H12.4 A2.4 2.4 0 0 1 10 42 V40.4 A2.4 2.4 0 0 1 12.4 38 Z"/>
    </g>
    <g data-part="post">
    <path class="gap" d="M15 39 V13 A9 9 0 0 1 33 13 V39 Z"/>
    <path d="M15 39 V13 A9 9 0 0 1 33 13 V39 Z"/>
    <path class="ko" d="M15.8 17 H32.2 A0.8 0.8 0 0 1 33 17.8 V22.2 A0.8 0.8 0 0 1 32.2 23 H15.8 A0.8 0.8 0 0 1 15 22.2 V17.8 A0.8 0.8 0 0 1 15.8 17 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M12.4 38 H35.6 A2.4 2.4 0 0 1 38 40.4 V42 A2.4 2.4 0 0 1 35.6 44.4 H12.4 A2.4 2.4 0 0 1 10 42 V40.4 A2.4 2.4 0 0 1 12.4 38 Z"/>
    </g>
    <g data-part="post">
    <path class="s" d="M15 39 V13 A9 9 0 0 1 33 13 V39 Z"/>
    <path class="s lt" d="M15.8 17 H32.2 A0.8 0.8 0 0 1 33 17.8 V22.2 A0.8 0.8 0 0 1 32.2 23 H15.8 A0.8 0.8 0 0 1 15 22.2 V17.8 A0.8 0.8 0 0 1 15.8 17 Z"/>
    </g>`,
  pen: { 0: "M11.3 41.2 L36.7 41.2", 1: [47, 6.9], 2: "M16.3 20 L31.7 20" },
  parts: { base: null, post: null },
  motion: [
    { verb: "ring", part: "post", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "boing" },
  ],
};
