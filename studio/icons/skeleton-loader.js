// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skeleton-loader", label: "Skeleton loader", group: "UI parts", story: "Almost there", color: "#A3B1CC", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["card"], back: [], top: ["ghost"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="card">
    <path class="sh" d="M8.6 5 H39.4 A5.6 5.6 0 0 1 45 10.6 V37.4 A5.6 5.6 0 0 1 39.4 43 H8.6 A5.6 5.6 0 0 1 3 37.4 V10.6 A5.6 5.6 0 0 1 8.6 5 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H39.4 A5.6 5.6 0 0 1 45 10.6 V37.4 A5.6 5.6 0 0 1 39.4 43 H8.6 A5.6 5.6 0 0 1 3 37.4 V10.6 A5.6 5.6 0 0 1 8.6 5 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="ghost">
    <path class="sh" d="M8.4 17 A5.6 5.6 0 1 0 19.6 17 A5.6 5.6 0 1 0 8.4 17 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.4 17 A5.6 5.6 0 1 0 19.6 17 A5.6 5.6 0 1 0 8.4 17 Z" fill="#7C8DB5"/>
    <path class="sh" d="M25 15.8 A2.2 2.2 0 0 1 25 11.4 L38 11.4 A2.2 2.2 0 0 1 38 15.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M25 15.8 A2.2 2.2 0 0 1 25 11.4 L38 11.4 A2.2 2.2 0 0 1 38 15.8 Z" fill="#7C8DB5"/>
    <path class="sh" d="M25 23.2 A2.2 2.2 0 0 1 25 18.8 L33 18.8 A2.2 2.2 0 0 1 33 23.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M25 23.2 A2.2 2.2 0 0 1 25 18.8 L33 18.8 A2.2 2.2 0 0 1 33 23.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M10.4 32.6 A2.2 2.2 0 0 1 10.4 28.2 L37.6 28.2 A2.2 2.2 0 0 1 37.6 32.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10.4 32.6 A2.2 2.2 0 0 1 10.4 28.2 L37.6 28.2 A2.2 2.2 0 0 1 37.6 32.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M10.4 39 A2 2 0 0 1 10.4 35 L27 35 A2 2 0 0 1 27 39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10.4 39 A2 2 0 0 1 10.4 35 L27 35 A2 2 0 0 1 27 39 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="card">
    <path class="gap" d="M8.6 5 H39.4 A5.6 5.6 0 0 1 45 10.6 V37.4 A5.6 5.6 0 0 1 39.4 43 H8.6 A5.6 5.6 0 0 1 3 37.4 V10.6 A5.6 5.6 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H39.4 A5.6 5.6 0 0 1 45 10.6 V37.4 A5.6 5.6 0 0 1 39.4 43 H8.6 A5.6 5.6 0 0 1 3 37.4 V10.6 A5.6 5.6 0 0 1 8.6 5 Z"/>
    </g>
    <g data-part="ghost">
    <path class="gap" d="M8.4 17 A5.6 5.6 0 1 0 19.6 17 A5.6 5.6 0 1 0 8.4 17 Z"/>
    <path d="M8.4 17 A5.6 5.6 0 1 0 19.6 17 A5.6 5.6 0 1 0 8.4 17 Z"/>
    <path class="gap" d="M25 15.8 A2.2 2.2 0 0 1 25 11.4 L38 11.4 A2.2 2.2 0 0 1 38 15.8 Z"/>
    <path d="M25 15.8 A2.2 2.2 0 0 1 25 11.4 L38 11.4 A2.2 2.2 0 0 1 38 15.8 Z"/>
    <path class="gap" d="M25 23.2 A2.2 2.2 0 0 1 25 18.8 L33 18.8 A2.2 2.2 0 0 1 33 23.2 Z"/>
    <path d="M25 23.2 A2.2 2.2 0 0 1 25 18.8 L33 18.8 A2.2 2.2 0 0 1 33 23.2 Z"/>
    <path class="gap" d="M10.4 32.6 A2.2 2.2 0 0 1 10.4 28.2 L37.6 28.2 A2.2 2.2 0 0 1 37.6 32.6 Z"/>
    <path d="M10.4 32.6 A2.2 2.2 0 0 1 10.4 28.2 L37.6 28.2 A2.2 2.2 0 0 1 37.6 32.6 Z"/>
    <path class="gap" d="M10.4 39 A2 2 0 0 1 10.4 35 L27 35 A2 2 0 0 1 27 39 Z"/>
    <path d="M10.4 39 A2 2 0 0 1 10.4 35 L27 35 A2 2 0 0 1 27 39 Z"/>
    </g>`,
  line: `
    <g data-part="card">
    <path class="s" d="M8.6 5 H39.4 A5.6 5.6 0 0 1 45 10.6 V37.4 A5.6 5.6 0 0 1 39.4 43 H8.6 A5.6 5.6 0 0 1 3 37.4 V10.6 A5.6 5.6 0 0 1 8.6 5 Z"/>
    </g>
    <g data-part="ghost">
    <path class="s ac" d="M8.4 17 A5.6 5.6 0 1 0 19.6 17 A5.6 5.6 0 1 0 8.4 17 Z"/>
    <path class="s ac" d="M25 15.8 A2.2 2.2 0 0 1 25 11.4 L38 11.4 A2.2 2.2 0 0 1 38 15.8 Z"/>
    <path class="s ac" d="M25 23.2 A2.2 2.2 0 0 1 25 18.8 L33 18.8 A2.2 2.2 0 0 1 33 23.2 Z"/>
    <path class="s ac" d="M10.4 32.6 A2.2 2.2 0 0 1 10.4 28.2 L37.6 28.2 A2.2 2.2 0 0 1 37.6 32.6 Z"/>
    <path class="s ac" d="M10.4 39 A2 2 0 0 1 10.4 35 L27 35 A2 2 0 0 1 27 39 Z"/>
    </g>`,
  pen: { 0: [41, 7.4], 2: "M24.3 13.6 L38.7 13.6", 3: "M24.3 21 L33.7 21", 4: "M9.7 30.4 L38.3 30.4", 5: "M9.9 37 L27.5 37" },
  parts: { card: null, ghost: null },
  motion: [
    { verb: "pop", part: "ghost", scale: 1.05, sfx: "dots", beats: 2, gap: 180 },
  ],
};
