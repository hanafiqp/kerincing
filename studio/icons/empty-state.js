// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "empty-state", label: "Empty state", group: "UI parts", story: "Nothing here yet", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["box"], back: ["ghost"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ghost">
    <path class="sh" d="M14.57 13.87 A1.8 1.8 0 0 1 11.43 12.13 L13.43 8.53 A1.8 1.8 0 0 1 16.57 10.27 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.57 13.87 A1.8 1.8 0 0 1 11.43 12.13 L13.43 8.53 A1.8 1.8 0 0 1 16.57 10.27 Z" fill="#FF8A3D"/>
    <path class="sh" d="M22.4 6.8 A1.8 1.8 0 0 1 22.4 3.2 L25.6 3.2 A1.8 1.8 0 0 1 25.6 6.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.4 6.8 A1.8 1.8 0 0 1 22.4 3.2 L25.6 3.2 A1.8 1.8 0 0 1 25.6 6.8 Z" fill="#FF8A3D"/>
    <path class="sh" d="M31.43 10.27 A1.8 1.8 0 0 1 34.57 8.53 L36.57 12.13 A1.8 1.8 0 0 1 33.43 13.87 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M31.43 10.27 A1.8 1.8 0 0 1 34.57 8.53 L36.57 12.13 A1.8 1.8 0 0 1 33.43 13.87 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M9 20 H39 L45 31 V39.6 A4.6 4.6 0 0 1 40.4 44.2 H7.6 A4.6 4.6 0 0 1 3 39.6 V31 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9 20 H39 L45 31 V39.6 A4.6 4.6 0 0 1 40.4 44.2 H7.6 A4.6 4.6 0 0 1 3 39.6 V31 Z" fill="#4A90FF"/>
    <path d="M4.4 31.4 L15.4 31.4 L18 36.4 L30 36.4 L32.6 31.4 L43.6 31.4" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ghost">
    <path class="gap" d="M14.57 13.87 A1.8 1.8 0 0 1 11.43 12.13 L13.43 8.53 A1.8 1.8 0 0 1 16.57 10.27 Z"/>
    <path d="M14.57 13.87 A1.8 1.8 0 0 1 11.43 12.13 L13.43 8.53 A1.8 1.8 0 0 1 16.57 10.27 Z"/>
    <path class="gap" d="M22.4 6.8 A1.8 1.8 0 0 1 22.4 3.2 L25.6 3.2 A1.8 1.8 0 0 1 25.6 6.8 Z"/>
    <path d="M22.4 6.8 A1.8 1.8 0 0 1 22.4 3.2 L25.6 3.2 A1.8 1.8 0 0 1 25.6 6.8 Z"/>
    <path class="gap" d="M31.43 10.27 A1.8 1.8 0 0 1 34.57 8.53 L36.57 12.13 A1.8 1.8 0 0 1 33.43 13.87 Z"/>
    <path d="M31.43 10.27 A1.8 1.8 0 0 1 34.57 8.53 L36.57 12.13 A1.8 1.8 0 0 1 33.43 13.87 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M9 20 H39 L45 31 V39.6 A4.6 4.6 0 0 1 40.4 44.2 H7.6 A4.6 4.6 0 0 1 3 39.6 V31 Z"/>
    <path d="M9 20 H39 L45 31 V39.6 A4.6 4.6 0 0 1 40.4 44.2 H7.6 A4.6 4.6 0 0 1 3 39.6 V31 Z"/>
    <path class="ko" d="M4.4 31.53 Q4.4 33.13 6 33.13 L13.55 33.13 Q14.35 33.13 14.72 33.84 L16.58 37.42 Q16.95 38.13 17.75 38.13 L30.25 38.13 Q31.05 38.13 31.42 37.42 L33.28 33.84 Q33.65 33.13 34.45 33.13 L42 33.13 Q43.6 33.13 43.6 31.53 L43.6 31.27 Q43.6 29.67 42 29.67 L32.35 29.67 Q31.55 29.67 31.18 30.38 L29.32 33.96 Q28.95 34.67 28.15 34.67 L19.85 34.67 Q19.05 34.67 18.68 33.96 L16.82 30.38 Q16.45 29.67 15.65 29.67 L6 29.67 Q4.4 29.67 4.4 31.27 Z"/>
    </g>`,
  line: `
    <g data-part="ghost">
    <path class="s ac" d="M14.57 13.87 A1.8 1.8 0 0 1 11.43 12.13 L13.43 8.53 A1.8 1.8 0 0 1 16.57 10.27 Z"/>
    <path class="s ac" d="M22.4 6.8 A1.8 1.8 0 0 1 22.4 3.2 L25.6 3.2 A1.8 1.8 0 0 1 25.6 6.8 Z"/>
    <path class="s ac" d="M31.43 10.27 A1.8 1.8 0 0 1 34.57 8.53 L36.57 12.13 A1.8 1.8 0 0 1 33.43 13.87 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M9 20 H39 L45 31 V39.6 A4.6 4.6 0 0 1 40.4 44.2 H7.6 A4.6 4.6 0 0 1 3 39.6 V31 Z"/>
    <path d="M4.4 31.4 L15.4 31.4 L18 36.4 L30 36.4 L32.6 31.4 L43.6 31.4"/>
    </g>`,
  pen: { 0: "M12.85 13.26 L15.15 9.14", 1: "M22.1 5 L25.9 5", 2: "M32.85 9.14 L35.15 13.26", 3: [20.6, 7.4] },
  parts: { ghost: null, box: null },
  motion: [
    { verb: "pop", part: "ghost", scale: 1.1, sfx: "dots" },
    { verb: "press", part: "box", depth: 1.4, sfx: "none" },
  ],
};
