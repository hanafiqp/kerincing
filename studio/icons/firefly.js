// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "firefly", label: "Firefly", group: "Insects & small animals", story: "A lamp of its own", color: "#6674C8", accent: "#FFBE2E",
  body: "creature", size: 0.1,
  glass: { front: ["glow", "body", "lamp", "head"], back: ["wings"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="glow">
    <path class="sh" d="M11.37 36.42 A1.7 1.7 0 0 1 12.63 39.58 L7.63 41.58 A1.7 1.7 0 0 1 6.37 38.42 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.37 36.42 A1.7 1.7 0 0 1 12.63 39.58 L7.63 41.58 A1.7 1.7 0 0 1 6.37 38.42 Z" fill="#FFBE2E"/>
    <path class="sh" d="M14 41.75 A1.6 1.6 0 0 1 16 44.25 L13 46.65 A1.6 1.6 0 0 1 11 44.15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 41.75 A1.6 1.6 0 0 1 16 44.25 L13 46.65 A1.6 1.6 0 0 1 11 44.15 Z" fill="#FFBE2E"/>
    <path class="sh" d="M35.37 39.58 A1.7 1.7 0 0 1 36.63 36.42 L41.63 38.42 A1.7 1.7 0 0 1 40.37 41.58 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M35.37 39.58 A1.7 1.7 0 0 1 36.63 36.42 L41.63 38.42 A1.7 1.7 0 0 1 40.37 41.58 Z" fill="#FFBE2E"/>
    <path class="sh" d="M32 44.25 A1.6 1.6 0 0 1 34 41.75 L37 44.15 A1.6 1.6 0 0 1 35 46.65 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32 44.25 A1.6 1.6 0 0 1 34 41.75 L37 44.15 A1.6 1.6 0 0 1 35 46.65 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="wings">
    <path class="sh" d="M21 19 C12 17 4 21 3 28 C11 31 19 28 22 23 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21 19 C12 17 4 21 3 28 C11 31 19 28 22 23 Z" fill="#7C8DB5"/>
    <path class="sh" d="M27 19 C36 17 44 21 45 28 C37 31 29 28 26 23 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M27 19 C36 17 44 21 45 28 C37 31 29 28 26 23 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M17 20 H31 V31 H17 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M17 20 H31 V31 H17 Z" fill="#6674C8"/>
    </g>
    <g data-part="lamp">
    <path class="sh" d="M17 30 H31 C31 38 28 43 24 44.6 C20 43 17 38 17 30 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 30 H31 C31 38 28 43 24 44.6 C20 43 17 38 17 30 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M17.4 14 A6.6 6.6 0 1 0 30.6 14 A6.6 6.6 0 1 0 17.4 14 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M17.4 14 A6.6 6.6 0 1 0 30.6 14 A6.6 6.6 0 1 0 17.4 14 Z" fill="#6674C8"/>
    <path class="sh" d="M20.09 8.95 Q21.22 8.32 20.59 7.18 L18.86 4.06 Q18.22 2.92 17.09 3.55 L16.91 3.65 Q15.78 4.28 16.41 5.42 L18.14 8.54 Q18.78 9.68 19.91 9.05 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M20.09 8.95 Q21.22 8.32 20.59 7.18 L18.86 4.06 Q18.22 2.92 17.09 3.55 L16.91 3.65 Q15.78 4.28 16.41 5.42 L18.14 8.54 Q18.78 9.68 19.91 9.05 Z" fill="#6674C8"/>
    <path class="sh" d="M28.09 9.05 Q29.22 9.68 29.86 8.54 L31.59 5.42 Q32.22 4.28 31.09 3.65 L30.91 3.55 Q29.78 2.92 29.14 4.06 L27.41 7.18 Q26.78 8.32 27.91 8.95 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M28.09 9.05 Q29.22 9.68 29.86 8.54 L31.59 5.42 Q32.22 4.28 31.09 3.65 L30.91 3.55 Q29.78 2.92 29.14 4.06 L27.41 7.18 Q26.78 8.32 27.91 8.95 Z" fill="#6674C8"/>
    <circle cx="21.4" cy="14" r="1.6" fill="#fff"/>
    <circle cx="26.6" cy="14" r="1.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="glow">
    <path class="gap" d="M11.37 36.42 A1.7 1.7 0 0 1 12.63 39.58 L7.63 41.58 A1.7 1.7 0 0 1 6.37 38.42 Z"/>
    <path d="M11.37 36.42 A1.7 1.7 0 0 1 12.63 39.58 L7.63 41.58 A1.7 1.7 0 0 1 6.37 38.42 Z"/>
    <path class="gap" d="M14 41.75 A1.6 1.6 0 0 1 16 44.25 L13 46.65 A1.6 1.6 0 0 1 11 44.15 Z"/>
    <path d="M14 41.75 A1.6 1.6 0 0 1 16 44.25 L13 46.65 A1.6 1.6 0 0 1 11 44.15 Z"/>
    <path class="gap" d="M35.37 39.58 A1.7 1.7 0 0 1 36.63 36.42 L41.63 38.42 A1.7 1.7 0 0 1 40.37 41.58 Z"/>
    <path d="M35.37 39.58 A1.7 1.7 0 0 1 36.63 36.42 L41.63 38.42 A1.7 1.7 0 0 1 40.37 41.58 Z"/>
    <path class="gap" d="M32 44.25 A1.6 1.6 0 0 1 34 41.75 L37 44.15 A1.6 1.6 0 0 1 35 46.65 Z"/>
    <path d="M32 44.25 A1.6 1.6 0 0 1 34 41.75 L37 44.15 A1.6 1.6 0 0 1 35 46.65 Z"/>
    </g>
    <g data-part="wings">
    <path class="gap" d="M21 19 C12 17 4 21 3 28 C11 31 19 28 22 23 Z"/>
    <path d="M21 19 C12 17 4 21 3 28 C11 31 19 28 22 23 Z"/>
    <path class="gap" d="M27 19 C36 17 44 21 45 28 C37 31 29 28 26 23 Z"/>
    <path d="M27 19 C36 17 44 21 45 28 C37 31 29 28 26 23 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M17 20 H31 V31 H17 Z"/>
    <path d="M17 20 H31 V31 H17 Z"/>
    </g>
    <g data-part="lamp">
    <path class="gap" d="M17 30 H31 C31 38 28 43 24 44.6 C20 43 17 38 17 30 Z"/>
    <path d="M17 30 H31 C31 38 28 43 24 44.6 C20 43 17 38 17 30 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M17.4 14 A6.6 6.6 0 1 0 30.6 14 A6.6 6.6 0 1 0 17.4 14 Z"/>
    <path d="M17.4 14 A6.6 6.6 0 1 0 30.6 14 A6.6 6.6 0 1 0 17.4 14 Z"/>
    <path class="gap" d="M20.09 8.95 Q21.22 8.32 20.59 7.18 L18.86 4.06 Q18.22 2.92 17.09 3.55 L16.91 3.65 Q15.78 4.28 16.41 5.42 L18.14 8.54 Q18.78 9.68 19.91 9.05 Z"/>
    <path d="M20.09 8.95 Q21.22 8.32 20.59 7.18 L18.86 4.06 Q18.22 2.92 17.09 3.55 L16.91 3.65 Q15.78 4.28 16.41 5.42 L18.14 8.54 Q18.78 9.68 19.91 9.05 Z"/>
    <path class="gap" d="M28.09 9.05 Q29.22 9.68 29.86 8.54 L31.59 5.42 Q32.22 4.28 31.09 3.65 L30.91 3.55 Q29.78 2.92 29.14 4.06 L27.41 7.18 Q26.78 8.32 27.91 8.95 Z"/>
    <path d="M28.09 9.05 Q29.22 9.68 29.86 8.54 L31.59 5.42 Q32.22 4.28 31.09 3.65 L30.91 3.55 Q29.78 2.92 29.14 4.06 L27.41 7.18 Q26.78 8.32 27.91 8.95 Z"/>
    <circle class="ko" cx="21.4" cy="14" r="1.6"/>
    <circle class="ko" cx="26.6" cy="14" r="1.6"/>
    </g>`,
  line: `
    <g data-part="glow">
    <path class="s ac" d="M11.37 36.42 A1.7 1.7 0 0 1 12.63 39.58 L7.63 41.58 A1.7 1.7 0 0 1 6.37 38.42 Z"/>
    <path class="s ac" d="M14 41.75 A1.6 1.6 0 0 1 16 44.25 L13 46.65 A1.6 1.6 0 0 1 11 44.15 Z"/>
    <path class="s ac" d="M35.37 39.58 A1.7 1.7 0 0 1 36.63 36.42 L41.63 38.42 A1.7 1.7 0 0 1 40.37 41.58 Z"/>
    <path class="s ac" d="M32 44.25 A1.6 1.6 0 0 1 34 41.75 L37 44.15 A1.6 1.6 0 0 1 35 46.65 Z"/>
    </g>
    <g data-part="wings">
    <path class="s ac" d="M21 19 C12 17 4 21 3 28 C11 31 19 28 22 23 Z"/>
    <path class="s ac" d="M27 19 C36 17 44 21 45 28 C37 31 29 28 26 23 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M17 20 H31 V31 H17 Z"/>
    </g>
    <g data-part="lamp">
    <path class="s ac" d="M17 30 H31 C31 38 28 43 24 44.6 C20 43 17 38 17 30 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M17.4 14 A6.6 6.6 0 1 0 30.6 14 A6.6 6.6 0 1 0 17.4 14 Z"/>
    <path class="s" d="M20.09 8.95 Q21.22 8.32 20.59 7.18 L18.86 4.06 Q18.22 2.92 17.09 3.55 L16.91 3.65 Q15.78 4.28 16.41 5.42 L18.14 8.54 Q18.78 9.68 19.91 9.05 Z"/>
    <path class="s" d="M28.09 9.05 Q29.22 9.68 29.86 8.54 L31.59 5.42 Q32.22 4.28 31.09 3.65 L30.91 3.55 Q29.78 2.92 29.14 4.06 L27.41 7.18 Q26.78 8.32 27.91 8.95 Z"/>
    <circle class="dot" cx="21.4" cy="14" r="1.36"/>
    <circle class="dot" cx="26.6" cy="14" r="1.36"/>
    </g>`,
  pen: { 0: "M12.19 37.93 L6.81 40.07", 1: "M15.08 42.94 L11.92 45.46", 2: "M35.81 37.93 L41.19 40.07", 3: "M32.92 42.94 L36.08 45.46", 4: "M20.48 21.82 L11.47 24.47 Q10.51 24.76 9.68 25.34 Q8.85 25.91 8.24 26.72 L6.53 29.02", 5: "M27.52 21.82 L36.53 24.47 Q37.49 24.76 38.32 25.34 Q39.15 25.91 39.76 26.72 L41.47 29.02", 7: [20.6, 6.2], 9: "M20 9 L17 3.6", 10: "M28 9 L31 3.6" },
  parts: { glow: null, wings: null, body: null, lamp: null, head: null },
  motion: [
    { verb: "pop", part: "lamp", scale: 1.12, sfx: "glow", beats: 2, gap: 180 },
    { verb: "pop", part: "glow", scale: 1.14, sfx: "none", beats: 2, gap: 180 },
  ],
};
