// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "embroidery-hoop", label: "Embroidery hoop", group: "Wear & sew", story: "A small flower takes a week", color: "#C98A3A", accent: "#FF5C93",
  body: "wood", size: 0.3,
  glass: { front: ["flower", "heart"], back: ["screw", "hoop"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screw">
    <path class="sh" d="M22 2.4 H26 A2 2 0 0 1 28 4.4 V7.4 A2 2 0 0 1 26 9.4 H22 A2 2 0 0 1 20 7.4 V4.4 A2 2 0 0 1 22 2.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22 2.4 H26 A2 2 0 0 1 28 4.4 V7.4 A2 2 0 0 1 26 9.4 H22 A2 2 0 0 1 20 7.4 V4.4 A2 2 0 0 1 22 2.4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="hoop">
    <path class="sh" d="M4.6 26 A19.4 19.4 0 1 0 43.4 26 A19.4 19.4 0 1 0 4.6 26 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M4.6 26 A19.4 19.4 0 1 0 43.4 26 A19.4 19.4 0 1 0 4.6 26 Z" fill="#C98A3A"/>
    <path d="M9.6 26 A14.4 14.4 0 1 0 38.4 26 A14.4 14.4 0 1 0 9.6 26 Z" fill="#f3e5d4"/>
    </g>
    <g data-part="flower">
    <path class="sh" d="M20.5 20.6 A3.5 3.5 0 1 0 27.5 20.6 A3.5 3.5 0 1 0 20.5 20.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M20.5 20.6 A3.5 3.5 0 1 0 27.5 20.6 A3.5 3.5 0 1 0 20.5 20.6 Z" fill="#FF5C93"/>
    <path class="sh" d="M25.64 24.33 A3.5 3.5 0 1 0 32.64 24.33 A3.5 3.5 0 1 0 25.64 24.33 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M25.64 24.33 A3.5 3.5 0 1 0 32.64 24.33 A3.5 3.5 0 1 0 25.64 24.33 Z" fill="#FF5C93"/>
    <path class="sh" d="M23.67 30.37 A3.5 3.5 0 1 0 30.67 30.37 A3.5 3.5 0 1 0 23.67 30.37 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M23.67 30.37 A3.5 3.5 0 1 0 30.67 30.37 A3.5 3.5 0 1 0 23.67 30.37 Z" fill="#FF5C93"/>
    <path class="sh" d="M17.33 30.37 A3.5 3.5 0 1 0 24.33 30.37 A3.5 3.5 0 1 0 17.33 30.37 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17.33 30.37 A3.5 3.5 0 1 0 24.33 30.37 A3.5 3.5 0 1 0 17.33 30.37 Z" fill="#FF5C93"/>
    <path class="sh" d="M15.36 24.33 A3.5 3.5 0 1 0 22.36 24.33 A3.5 3.5 0 1 0 15.36 24.33 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M15.36 24.33 A3.5 3.5 0 1 0 22.36 24.33 A3.5 3.5 0 1 0 15.36 24.33 Z" fill="#FF5C93"/>
    </g>
    <g data-part="heart">
    <path class="sh" d="M21.2 26 A2.8 2.8 0 1 0 26.8 26 A2.8 2.8 0 1 0 21.2 26 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.2 26 A2.8 2.8 0 1 0 26.8 26 A2.8 2.8 0 1 0 21.2 26 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screw">
    <path class="gap" d="M22 2.4 H26 A2 2 0 0 1 28 4.4 V7.4 A2 2 0 0 1 26 9.4 H22 A2 2 0 0 1 20 7.4 V4.4 A2 2 0 0 1 22 2.4 Z"/>
    <path d="M22 2.4 H26 A2 2 0 0 1 28 4.4 V7.4 A2 2 0 0 1 26 9.4 H22 A2 2 0 0 1 20 7.4 V4.4 A2 2 0 0 1 22 2.4 Z"/>
    </g>
    <g data-part="hoop">
    <path class="gap" d="M4.6 26 A19.4 19.4 0 1 0 43.4 26 A19.4 19.4 0 1 0 4.6 26 Z"/>
    <path d="M4.6 26 A19.4 19.4 0 1 0 43.4 26 A19.4 19.4 0 1 0 4.6 26 Z"/>
    <path class="ko" d="M9.6 26 A14.4 14.4 0 1 0 38.4 26 A14.4 14.4 0 1 0 9.6 26 Z"/>
    </g>
    <g data-part="flower">
    <path class="gap" d="M20.5 20.6 A3.5 3.5 0 1 0 27.5 20.6 A3.5 3.5 0 1 0 20.5 20.6 Z"/>
    <path d="M20.5 20.6 A3.5 3.5 0 1 0 27.5 20.6 A3.5 3.5 0 1 0 20.5 20.6 Z"/>
    <path class="gap" d="M25.64 24.33 A3.5 3.5 0 1 0 32.64 24.33 A3.5 3.5 0 1 0 25.64 24.33 Z"/>
    <path d="M25.64 24.33 A3.5 3.5 0 1 0 32.64 24.33 A3.5 3.5 0 1 0 25.64 24.33 Z"/>
    <path class="gap" d="M23.67 30.37 A3.5 3.5 0 1 0 30.67 30.37 A3.5 3.5 0 1 0 23.67 30.37 Z"/>
    <path d="M23.67 30.37 A3.5 3.5 0 1 0 30.67 30.37 A3.5 3.5 0 1 0 23.67 30.37 Z"/>
    <path class="gap" d="M17.33 30.37 A3.5 3.5 0 1 0 24.33 30.37 A3.5 3.5 0 1 0 17.33 30.37 Z"/>
    <path d="M17.33 30.37 A3.5 3.5 0 1 0 24.33 30.37 A3.5 3.5 0 1 0 17.33 30.37 Z"/>
    <path class="gap" d="M15.36 24.33 A3.5 3.5 0 1 0 22.36 24.33 A3.5 3.5 0 1 0 15.36 24.33 Z"/>
    <path d="M15.36 24.33 A3.5 3.5 0 1 0 22.36 24.33 A3.5 3.5 0 1 0 15.36 24.33 Z"/>
    </g>
    <g data-part="heart">
    <path class="gap" d="M21.2 26 A2.8 2.8 0 1 0 26.8 26 A2.8 2.8 0 1 0 21.2 26 Z"/>
    <path d="M21.2 26 A2.8 2.8 0 1 0 26.8 26 A2.8 2.8 0 1 0 21.2 26 Z"/>
    </g>`,
  line: `
    <g data-part="screw">
    <path class="s ac" d="M22 2.4 H26 A2 2 0 0 1 28 4.4 V7.4 A2 2 0 0 1 26 9.4 H22 A2 2 0 0 1 20 7.4 V4.4 A2 2 0 0 1 22 2.4 Z"/>
    </g>
    <g data-part="hoop">
    <path class="s" d="M4.6 26 A19.4 19.4 0 1 0 43.4 26 A19.4 19.4 0 1 0 4.6 26 Z"/>
    <path class="s lt" d="M9.6 26 A14.4 14.4 0 1 0 38.4 26 A14.4 14.4 0 1 0 9.6 26 Z"/>
    </g>
    <g data-part="flower">
    <path class="s ac" d="M20.5 20.6 A3.5 3.5 0 1 0 27.5 20.6 A3.5 3.5 0 1 0 20.5 20.6 Z"/>
    <path class="s ac" d="M25.64 24.33 A3.5 3.5 0 1 0 32.64 24.33 A3.5 3.5 0 1 0 25.64 24.33 Z"/>
    <path class="s ac" d="M23.67 30.37 A3.5 3.5 0 1 0 30.67 30.37 A3.5 3.5 0 1 0 23.67 30.37 Z"/>
    <path class="s ac" d="M17.33 30.37 A3.5 3.5 0 1 0 24.33 30.37 A3.5 3.5 0 1 0 17.33 30.37 Z"/>
    <path class="s ac" d="M15.36 24.33 A3.5 3.5 0 1 0 22.36 24.33 A3.5 3.5 0 1 0 15.36 24.33 Z"/>
    </g>
    <g data-part="heart">
    <path class="s ac" d="M21.2 26 A2.8 2.8 0 1 0 26.8 26 A2.8 2.8 0 1 0 21.2 26 Z"/>
    </g>`,
  pen: { 0: "M24 8.1 L24 5.9 L26.7 5.9", 1: [68.6, 7.4] },
  parts: { screw: null, hoop: null, flower: null, heart: null },
  motion: [
    { verb: "pop", part: "flower", scale: 1.12, sfx: "rustle" },
  ],
};
