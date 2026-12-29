// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barometer", label: "Barometer", group: "Weather", story: "Needle swings to storm", color: "#C98A3A", accent: "#FF5263",
  body: "metal", size: 0.8,
  glass: { front: ["case"], back: ["needle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="case">
    <path d="M9 24 A15 15 0 1 0 39 24 A15 15 0 1 0 9 24 Z" fill="#f3e5d4"/>
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z" fill="#C98A3A"/>
    </g>
    <g data-part="needle">
    <path class="sh" d="M25.38 25.31 A1.9 1.9 0 0 1 22.62 22.69 L30.62 14.29 A1.9 1.9 0 0 1 33.38 16.91 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.38 25.31 A1.9 1.9 0 0 1 22.62 22.69 L30.62 14.29 A1.9 1.9 0 0 1 33.38 16.91 Z" fill="#FF5263"/>
    <path class="sh" d="M20.8 24 A3.2 3.2 0 1 0 27.2 24 A3.2 3.2 0 1 0 20.8 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.8 24 A3.2 3.2 0 1 0 27.2 24 A3.2 3.2 0 1 0 20.8 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="case">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    </g>
    <g data-part="needle">
    <path class="gap" d="M25.38 25.31 A1.9 1.9 0 0 1 22.62 22.69 L30.62 14.29 A1.9 1.9 0 0 1 33.38 16.91 Z"/>
    <path d="M25.38 25.31 A1.9 1.9 0 0 1 22.62 22.69 L30.62 14.29 A1.9 1.9 0 0 1 33.38 16.91 Z"/>
    <path class="gap" d="M20.8 24 A3.2 3.2 0 1 0 27.2 24 A3.2 3.2 0 1 0 20.8 24 Z"/>
    <path d="M20.8 24 A3.2 3.2 0 1 0 27.2 24 A3.2 3.2 0 1 0 20.8 24 Z"/>
    </g>`,
  line: `
    <g data-part="case">
    <path class="s lt" d="M9 24 A15 15 0 1 0 39 24 A15 15 0 1 0 9 24 Z"/>
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 9.6 A14.4 14.4 0 1 1 24 38.4 A14.4 14.4 0 1 1 24 9.6 Z"/>
    </g>
    <g data-part="needle">
    <path class="s ac" d="M25.38 25.31 A1.9 1.9 0 0 1 22.62 22.69 L30.62 14.29 A1.9 1.9 0 0 1 33.38 16.91 Z"/>
    <path class="s ac" d="M20.8 24 A3.2 3.2 0 1 0 27.2 24 A3.2 3.2 0 1 0 20.8 24 Z"/>
    </g>`,
  parts: { case: null, needle: null },
  motion: [
    { verb: "ring", part: "needle", pivot: [24, 24], amp: 34, cycles: 2, tone: "none", sfx: "clink" },
  ],
};
