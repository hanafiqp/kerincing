// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "meeting-point", label: "Meeting point", group: "Trips", story: "Everybody comes here", color: "#2FC274", accent: "#FF8A3D",
  body: "metal", size: 0.6,
  glass: { front: ["spot"], back: ["arrows"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrows">
    <path class="sh" d="M3.34 4.36 Q3 3 4.36 3.34 L13.64 5.66 Q15 6 14.01 6.99 L6.99 14.01 Q6 15 5.66 13.64 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.34 4.36 Q3 3 4.36 3.34 L13.64 5.66 Q15 6 14.01 6.99 L6.99 14.01 Q6 15 5.66 13.64 Z" fill="#FF8A3D"/>
    <path class="sh" d="M44.66 4.36 Q45 3 43.64 3.34 L34.36 5.66 Q33 6 33.99 6.99 L41.01 14.01 Q42 15 42.34 13.64 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M44.66 4.36 Q45 3 43.64 3.34 L34.36 5.66 Q33 6 33.99 6.99 L41.01 14.01 Q42 15 42.34 13.64 Z" fill="#FF8A3D"/>
    <path class="sh" d="M3.34 43.64 Q3 45 4.36 44.66 L13.64 42.34 Q15 42 14.01 41.01 L6.99 33.99 Q6 33 5.66 34.36 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.34 43.64 Q3 45 4.36 44.66 L13.64 42.34 Q15 42 14.01 41.01 L6.99 33.99 Q6 33 5.66 34.36 Z" fill="#FF8A3D"/>
    <path class="sh" d="M44.66 43.64 Q45 45 43.64 44.66 L34.36 42.34 Q33 42 33.99 41.01 L41.01 33.99 Q42 33 42.34 34.36 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M44.66 43.64 Q45 45 43.64 44.66 L34.36 42.34 Q33 42 33.99 41.01 L41.01 33.99 Q42 33 42.34 34.36 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="spot">
    <path class="sh" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z" fill="#2FC274"/>
    <circle cx="24" cy="24" r="4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrows">
    <path class="gap" d="M3.34 4.36 Q3 3 4.36 3.34 L13.64 5.66 Q15 6 14.01 6.99 L6.99 14.01 Q6 15 5.66 13.64 Z"/>
    <path d="M3.34 4.36 Q3 3 4.36 3.34 L13.64 5.66 Q15 6 14.01 6.99 L6.99 14.01 Q6 15 5.66 13.64 Z"/>
    <path class="gap" d="M44.66 4.36 Q45 3 43.64 3.34 L34.36 5.66 Q33 6 33.99 6.99 L41.01 14.01 Q42 15 42.34 13.64 Z"/>
    <path d="M44.66 4.36 Q45 3 43.64 3.34 L34.36 5.66 Q33 6 33.99 6.99 L41.01 14.01 Q42 15 42.34 13.64 Z"/>
    <path class="gap" d="M3.34 43.64 Q3 45 4.36 44.66 L13.64 42.34 Q15 42 14.01 41.01 L6.99 33.99 Q6 33 5.66 34.36 Z"/>
    <path d="M3.34 43.64 Q3 45 4.36 44.66 L13.64 42.34 Q15 42 14.01 41.01 L6.99 33.99 Q6 33 5.66 34.36 Z"/>
    <path class="gap" d="M44.66 43.64 Q45 45 43.64 44.66 L34.36 42.34 Q33 42 33.99 41.01 L41.01 33.99 Q42 33 42.34 34.36 Z"/>
    <path d="M44.66 43.64 Q45 45 43.64 44.66 L34.36 42.34 Q33 42 33.99 41.01 L41.01 33.99 Q42 33 42.34 34.36 Z"/>
    </g>
    <g data-part="spot">
    <path class="gap" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <path d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <circle class="ko" cx="24" cy="24" r="4"/>
    </g>`,
  line: `
    <g data-part="arrows">
    <path class="s ac" d="M3.34 4.36 Q3 3 4.36 3.34 L13.64 5.66 Q15 6 14.01 6.99 L6.99 14.01 Q6 15 5.66 13.64 Z"/>
    <path class="s ac" d="M44.66 4.36 Q45 3 43.64 3.34 L34.36 5.66 Q33 6 33.99 6.99 L41.01 14.01 Q42 15 42.34 13.64 Z"/>
    <path class="s ac" d="M3.34 43.64 Q3 45 4.36 44.66 L13.64 42.34 Q15 42 14.01 41.01 L6.99 33.99 Q6 33 5.66 34.36 Z"/>
    <path class="s ac" d="M44.66 43.64 Q45 45 43.64 44.66 L34.36 42.34 Q33 42 33.99 41.01 L41.01 33.99 Q42 33 42.34 34.36 Z"/>
    </g>
    <g data-part="spot">
    <path class="s" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <circle class="dot" cx="24" cy="24" r="3.4"/>
    </g>`,
  pen: { 4: [39.2, 6.2] },
  parts: { arrows: null, spot: null },
  motion: [
    { verb: "pop", part: "arrows", scale: 0.86, sfx: "ping" },
    { verb: "pop", part: "spot", scale: 1.14, sfx: "none", delay: 90 },
  ],
};
