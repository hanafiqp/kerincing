// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plane-window", label: "Plane window", group: "Aircraft", story: "Look, our house", color: "#4A90FF", accent: "#A3B1CC",
  body: "plastic", size: 1,
  glass: { front: ["frame", "glass"], back: [], top: ["cloud", "shade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M22 2.6 H26 A15 15 0 0 1 41 17.6 V30.4 A15 15 0 0 1 26 45.4 H22 A15 15 0 0 1 7 30.4 V17.6 A15 15 0 0 1 22 2.6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M22 2.6 H26 A15 15 0 0 1 41 17.6 V30.4 A15 15 0 0 1 26 45.4 H22 A15 15 0 0 1 7 30.4 V17.6 A15 15 0 0 1 22 2.6 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M23 8.6 H25 A10 10 0 0 1 35 18.6 V29.4 A10 10 0 0 1 25 39.4 H23 A10 10 0 0 1 13 29.4 V18.6 A10 10 0 0 1 23 8.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23 8.6 H25 A10 10 0 0 1 35 18.6 V29.4 A10 10 0 0 1 25 39.4 H23 A10 10 0 0 1 13 29.4 V18.6 A10 10 0 0 1 23 8.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="cloud">
    <path class="sh" d="M15 35 C15 30 19 29 21 30 C23 26 29 26.4 30 30.4 C33 30 34.6 32 34 34 C32 37.6 28 39.4 24 39.4 C20 39.4 17 38 15 35 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M15 35 C15 30 19 29 21 30 C23 26 29 26.4 30 30.4 C33 30 34.6 32 34 34 C32 37.6 28 39.4 24 39.4 C20 39.4 17 38 15 35 Z" fill="#fff"/>
    </g>
    <g data-part="shade">
    <path class="sh" d="M13 18.6 A10 10 0 0 1 23 8.6 H25 A10 10 0 0 1 35 18.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M13 18.6 A10 10 0 0 1 23 8.6 H25 A10 10 0 0 1 35 18.6 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M22 2.6 H26 A15 15 0 0 1 41 17.6 V30.4 A15 15 0 0 1 26 45.4 H22 A15 15 0 0 1 7 30.4 V17.6 A15 15 0 0 1 22 2.6 Z"/>
    <path d="M22 2.6 H26 A15 15 0 0 1 41 17.6 V30.4 A15 15 0 0 1 26 45.4 H22 A15 15 0 0 1 7 30.4 V17.6 A15 15 0 0 1 22 2.6 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M23 8.6 H25 A10 10 0 0 1 35 18.6 V29.4 A10 10 0 0 1 25 39.4 H23 A10 10 0 0 1 13 29.4 V18.6 A10 10 0 0 1 23 8.6 Z"/>
    <path d="M23 8.6 H25 A10 10 0 0 1 35 18.6 V29.4 A10 10 0 0 1 25 39.4 H23 A10 10 0 0 1 13 29.4 V18.6 A10 10 0 0 1 23 8.6 Z"/>
    </g>
    <g data-part="cloud">
    <path class="gap" d="M15 35 C15 30 19 29 21 30 C23 26 29 26.4 30 30.4 C33 30 34.6 32 34 34 C32 37.6 28 39.4 24 39.4 C20 39.4 17 38 15 35 Z"/>
    <path d="M15 35 C15 30 19 29 21 30 C23 26 29 26.4 30 30.4 C33 30 34.6 32 34 34 C32 37.6 28 39.4 24 39.4 C20 39.4 17 38 15 35 Z"/>
    </g>
    <g data-part="shade">
    <path class="gap" d="M13 18.6 A10 10 0 0 1 23 8.6 H25 A10 10 0 0 1 35 18.6 Z"/>
    <path d="M13 18.6 A10 10 0 0 1 23 8.6 H25 A10 10 0 0 1 35 18.6 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M22 2.6 H26 A15 15 0 0 1 41 17.6 V30.4 A15 15 0 0 1 26 45.4 H22 A15 15 0 0 1 7 30.4 V17.6 A15 15 0 0 1 22 2.6 Z"/>
    </g>
    <g data-part="glass">
    <path class="s" d="M23 8.6 H25 A10 10 0 0 1 35 18.6 V29.4 A10 10 0 0 1 25 39.4 H23 A10 10 0 0 1 13 29.4 V18.6 A10 10 0 0 1 23 8.6 Z"/>
    </g>
    <g data-part="cloud">
    <path class="s ac" d="M15 35 C15 30 19 29 21 30 C23 26 29 26.4 30 30.4 C33 30 34.6 32 34 34 C32 37.6 28 39.4 24 39.4 C20 39.4 17 38 15 35 Z"/>
    </g>
    <g data-part="shade">
    <path class="s ac" d="M13 18.6 A10 10 0 0 1 23 8.6 H25 A10 10 0 0 1 35 18.6 Z"/>
    </g>`,
  pen: { 0: [16.4, 7.4] },
  parts: { frame: null, glass: null, cloud: null, shade: null },
  motion: [
    { verb: "slide", part: "shade", by: [0, -3], hold: 50, sfx: "latch" },
  ],
};
