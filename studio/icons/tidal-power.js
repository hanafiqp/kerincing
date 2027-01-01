// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tidal-power", label: "Tidal power", group: "Energy", story: "The moon does the work", color: "#4A90FF", accent: "#FFBE2E",
  body: "metal", size: 5,
  glass: { front: ["blades", "sea"], back: ["post"], top: ["hub"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="blades">
    <path class="sh" d="M24 17 C20.6 13 21 6 24 2.6 C27 6 27.4 13 24 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 17 C20.6 13 21 6 24 2.6 C27 6 27.4 13 24 17 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 17 C29.16 16.06 35.03 19.9 36.47 24.2 C32.03 25.1 25.76 21.94 24 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 17 C29.16 16.06 35.03 19.9 36.47 24.2 C32.03 25.1 25.76 21.94 24 17 Z" fill="#FFBE2E"/>
    <path class="sh" d="M24 17 C22.24 21.94 15.97 25.1 11.53 24.2 C12.97 19.9 18.84 16.06 24 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 17 C22.24 21.94 15.97 25.1 11.53 24.2 C12.97 19.9 18.84 16.06 24 17 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="hub">
    <path class="sh" d="M20.4 17 A3.6 3.6 0 1 0 27.6 17 A3.6 3.6 0 1 0 20.4 17 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M20.4 17 A3.6 3.6 0 1 0 27.6 17 A3.6 3.6 0 1 0 20.4 17 Z" fill="#26315C"/>
    </g>
    <g data-part="post">
    <path class="sh" d="M21.7 20 A2.3 2.3 0 0 1 26.3 20 L26.3 36 A2.3 2.3 0 0 1 21.7 36 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.7 20 A2.3 2.3 0 0 1 26.3 20 L26.3 36 A2.3 2.3 0 0 1 21.7 36 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="sea">
    <path class="sh" d="M3 32 C7 28 11 28 14 31 C17 34 21 34 24 31 C27 28 31 28 34 31 C37 34 41 34 45 32 V39 A6 6 0 0 1 39 45 H9 A6 6 0 0 1 3 39 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3 32 C7 28 11 28 14 31 C17 34 21 34 24 31 C27 28 31 28 34 31 C37 34 41 34 45 32 V39 A6 6 0 0 1 39 45 H9 A6 6 0 0 1 3 39 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="blades">
    <path class="gap" d="M24 17 C20.6 13 21 6 24 2.6 C27 6 27.4 13 24 17 Z"/>
    <path d="M24 17 C20.6 13 21 6 24 2.6 C27 6 27.4 13 24 17 Z"/>
    <path class="gap" d="M24 17 C29.16 16.06 35.03 19.9 36.47 24.2 C32.03 25.1 25.76 21.94 24 17 Z"/>
    <path d="M24 17 C29.16 16.06 35.03 19.9 36.47 24.2 C32.03 25.1 25.76 21.94 24 17 Z"/>
    <path class="gap" d="M24 17 C22.24 21.94 15.97 25.1 11.53 24.2 C12.97 19.9 18.84 16.06 24 17 Z"/>
    <path d="M24 17 C22.24 21.94 15.97 25.1 11.53 24.2 C12.97 19.9 18.84 16.06 24 17 Z"/>
    </g>
    <g data-part="hub">
    <path class="gap" d="M20.4 17 A3.6 3.6 0 1 0 27.6 17 A3.6 3.6 0 1 0 20.4 17 Z"/>
    <path d="M20.4 17 A3.6 3.6 0 1 0 27.6 17 A3.6 3.6 0 1 0 20.4 17 Z"/>
    </g>
    <g data-part="post">
    <path class="gap" d="M21.7 20 A2.3 2.3 0 0 1 26.3 20 L26.3 36 A2.3 2.3 0 0 1 21.7 36 Z"/>
    <path d="M21.7 20 A2.3 2.3 0 0 1 26.3 20 L26.3 36 A2.3 2.3 0 0 1 21.7 36 Z"/>
    </g>
    <g data-part="sea">
    <path class="gap" d="M3 32 C7 28 11 28 14 31 C17 34 21 34 24 31 C27 28 31 28 34 31 C37 34 41 34 45 32 V39 A6 6 0 0 1 39 45 H9 A6 6 0 0 1 3 39 Z"/>
    <path d="M3 32 C7 28 11 28 14 31 C17 34 21 34 24 31 C27 28 31 28 34 31 C37 34 41 34 45 32 V39 A6 6 0 0 1 39 45 H9 A6 6 0 0 1 3 39 Z"/>
    </g>`,
  line: `
    <g data-part="blades">
    <path class="s ac" d="M24 17 C20.6 13 21 6 24 2.6 C27 6 27.4 13 24 17 Z"/>
    <path class="s ac" d="M24 17 C29.16 16.06 35.03 19.9 36.47 24.2 C32.03 25.1 25.76 21.94 24 17 Z"/>
    <path class="s ac" d="M24 17 C22.24 21.94 15.97 25.1 11.53 24.2 C12.97 19.9 18.84 16.06 24 17 Z"/>
    </g>
    <g data-part="hub">
    <path class="s ac" d="M20.4 17 A3.6 3.6 0 1 0 27.6 17 A3.6 3.6 0 1 0 20.4 17 Z"/>
    </g>
    <g data-part="post">
    <path class="s ac" d="M21.7 20 A2.3 2.3 0 0 1 26.3 20 L26.3 36 A2.3 2.3 0 0 1 21.7 36 Z"/>
    </g>
    <g data-part="sea">
    <path class="s" d="M3 32 C7 28 11 28 14 31 C17 34 21 34 24 31 C27 28 31 28 34 31 C37 34 41 34 45 32 V39 A6 6 0 0 1 39 45 H9 A6 6 0 0 1 3 39 Z"/>
    </g>`,
  pen: { 0: "M24.02 15.7 L24.05 3.9", 1: "M25.11 17.67 L35.32 23.59", 2: "M22.86 17.63 L12.63 23.51", 4: "M24 19.2 L24 36.8", 5: [36.2, 7.4] },
  parts: { blades: null, hub: null, post: null, sea: null },
  motion: [
    { verb: "spin", part: "blades", pivot: [24, 17], turns: 1, duration: 800, sfx: "water" },
  ],
};
