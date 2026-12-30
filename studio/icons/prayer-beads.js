// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "prayer-beads", label: "Prayer beads", group: "Faith", story: "Counted one by one", color: "#C98A3A", accent: "#FF5263",
  body: "wood", size: 0.2,
  glass: { front: ["beads"], back: ["tassel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beads">
    <path class="sh" d="M34.1 22.78 A4 4 0 1 0 42.1 22.78 A4 4 0 1 0 34.1 22.78 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M34.1 22.78 A4 4 0 1 0 42.1 22.78 A4 4 0 1 0 34.1 22.78 Z" fill="#C98A3A"/>
    <path class="sh" d="M30.32 29.32 A4 4 0 1 0 38.32 29.32 A4 4 0 1 0 30.32 29.32 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M30.32 29.32 A4 4 0 1 0 38.32 29.32 A4 4 0 1 0 30.32 29.32 Z" fill="#C98A3A"/>
    <path class="sh" d="M23.78 33.1 A4 4 0 1 0 31.78 33.1 A4 4 0 1 0 23.78 33.1 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23.78 33.1 A4 4 0 1 0 31.78 33.1 A4 4 0 1 0 23.78 33.1 Z" fill="#C98A3A"/>
    <path class="sh" d="M16.22 33.1 A4 4 0 1 0 24.22 33.1 A4 4 0 1 0 16.22 33.1 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M16.22 33.1 A4 4 0 1 0 24.22 33.1 A4 4 0 1 0 16.22 33.1 Z" fill="#C98A3A"/>
    <path class="sh" d="M9.68 29.32 A4 4 0 1 0 17.68 29.32 A4 4 0 1 0 9.68 29.32 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9.68 29.32 A4 4 0 1 0 17.68 29.32 A4 4 0 1 0 9.68 29.32 Z" fill="#C98A3A"/>
    <path class="sh" d="M5.9 22.78 A4 4 0 1 0 13.9 22.78 A4 4 0 1 0 5.9 22.78 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.9 22.78 A4 4 0 1 0 13.9 22.78 A4 4 0 1 0 5.9 22.78 Z" fill="#C98A3A"/>
    <path class="sh" d="M5.9 15.22 A4 4 0 1 0 13.9 15.22 A4 4 0 1 0 5.9 15.22 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.9 15.22 A4 4 0 1 0 13.9 15.22 A4 4 0 1 0 5.9 15.22 Z" fill="#C98A3A"/>
    <path class="sh" d="M9.68 8.68 A4 4 0 1 0 17.68 8.68 A4 4 0 1 0 9.68 8.68 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9.68 8.68 A4 4 0 1 0 17.68 8.68 A4 4 0 1 0 9.68 8.68 Z" fill="#C98A3A"/>
    <path class="sh" d="M16.22 4.9 A4 4 0 1 0 24.22 4.9 A4 4 0 1 0 16.22 4.9 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M16.22 4.9 A4 4 0 1 0 24.22 4.9 A4 4 0 1 0 16.22 4.9 Z" fill="#C98A3A"/>
    <path class="sh" d="M23.78 4.9 A4 4 0 1 0 31.78 4.9 A4 4 0 1 0 23.78 4.9 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23.78 4.9 A4 4 0 1 0 31.78 4.9 A4 4 0 1 0 23.78 4.9 Z" fill="#C98A3A"/>
    <path class="sh" d="M30.32 8.68 A4 4 0 1 0 38.32 8.68 A4 4 0 1 0 30.32 8.68 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M30.32 8.68 A4 4 0 1 0 38.32 8.68 A4 4 0 1 0 30.32 8.68 Z" fill="#C98A3A"/>
    <path class="sh" d="M34.1 15.22 A4 4 0 1 0 42.1 15.22 A4 4 0 1 0 34.1 15.22 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M34.1 15.22 A4 4 0 1 0 42.1 15.22 A4 4 0 1 0 34.1 15.22 Z" fill="#C98A3A"/>
    </g>
    <g data-part="tassel">
    <path class="sh" d="M21.6 34 H26.4 L29 45 H19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21.6 34 H26.4 L29 45 H19 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beads">
    <path class="gap" d="M34.1 22.78 A4 4 0 1 0 42.1 22.78 A4 4 0 1 0 34.1 22.78 Z"/>
    <path d="M34.1 22.78 A4 4 0 1 0 42.1 22.78 A4 4 0 1 0 34.1 22.78 Z"/>
    <path class="gap" d="M30.32 29.32 A4 4 0 1 0 38.32 29.32 A4 4 0 1 0 30.32 29.32 Z"/>
    <path d="M30.32 29.32 A4 4 0 1 0 38.32 29.32 A4 4 0 1 0 30.32 29.32 Z"/>
    <path class="gap" d="M23.78 33.1 A4 4 0 1 0 31.78 33.1 A4 4 0 1 0 23.78 33.1 Z"/>
    <path d="M23.78 33.1 A4 4 0 1 0 31.78 33.1 A4 4 0 1 0 23.78 33.1 Z"/>
    <path class="gap" d="M16.22 33.1 A4 4 0 1 0 24.22 33.1 A4 4 0 1 0 16.22 33.1 Z"/>
    <path d="M16.22 33.1 A4 4 0 1 0 24.22 33.1 A4 4 0 1 0 16.22 33.1 Z"/>
    <path class="gap" d="M9.68 29.32 A4 4 0 1 0 17.68 29.32 A4 4 0 1 0 9.68 29.32 Z"/>
    <path d="M9.68 29.32 A4 4 0 1 0 17.68 29.32 A4 4 0 1 0 9.68 29.32 Z"/>
    <path class="gap" d="M5.9 22.78 A4 4 0 1 0 13.9 22.78 A4 4 0 1 0 5.9 22.78 Z"/>
    <path d="M5.9 22.78 A4 4 0 1 0 13.9 22.78 A4 4 0 1 0 5.9 22.78 Z"/>
    <path class="gap" d="M5.9 15.22 A4 4 0 1 0 13.9 15.22 A4 4 0 1 0 5.9 15.22 Z"/>
    <path d="M5.9 15.22 A4 4 0 1 0 13.9 15.22 A4 4 0 1 0 5.9 15.22 Z"/>
    <path class="gap" d="M9.68 8.68 A4 4 0 1 0 17.68 8.68 A4 4 0 1 0 9.68 8.68 Z"/>
    <path d="M9.68 8.68 A4 4 0 1 0 17.68 8.68 A4 4 0 1 0 9.68 8.68 Z"/>
    <path class="gap" d="M16.22 4.9 A4 4 0 1 0 24.22 4.9 A4 4 0 1 0 16.22 4.9 Z"/>
    <path d="M16.22 4.9 A4 4 0 1 0 24.22 4.9 A4 4 0 1 0 16.22 4.9 Z"/>
    <path class="gap" d="M23.78 4.9 A4 4 0 1 0 31.78 4.9 A4 4 0 1 0 23.78 4.9 Z"/>
    <path d="M23.78 4.9 A4 4 0 1 0 31.78 4.9 A4 4 0 1 0 23.78 4.9 Z"/>
    <path class="gap" d="M30.32 8.68 A4 4 0 1 0 38.32 8.68 A4 4 0 1 0 30.32 8.68 Z"/>
    <path d="M30.32 8.68 A4 4 0 1 0 38.32 8.68 A4 4 0 1 0 30.32 8.68 Z"/>
    <path class="gap" d="M34.1 15.22 A4 4 0 1 0 42.1 15.22 A4 4 0 1 0 34.1 15.22 Z"/>
    <path d="M34.1 15.22 A4 4 0 1 0 42.1 15.22 A4 4 0 1 0 34.1 15.22 Z"/>
    </g>
    <g data-part="tassel">
    <path class="gap" d="M21.6 34 H26.4 L29 45 H19 Z"/>
    <path d="M21.6 34 H26.4 L29 45 H19 Z"/>
    </g>`,
  line: `
    <g data-part="beads">
    <path class="s" d="M34.1 22.78 A4 4 0 1 0 42.1 22.78 A4 4 0 1 0 34.1 22.78 Z"/>
    <path class="s" d="M30.32 29.32 A4 4 0 1 0 38.32 29.32 A4 4 0 1 0 30.32 29.32 Z"/>
    <path class="s" d="M23.78 33.1 A4 4 0 1 0 31.78 33.1 A4 4 0 1 0 23.78 33.1 Z"/>
    <path class="s" d="M16.22 33.1 A4 4 0 1 0 24.22 33.1 A4 4 0 1 0 16.22 33.1 Z"/>
    <path class="s" d="M9.68 29.32 A4 4 0 1 0 17.68 29.32 A4 4 0 1 0 9.68 29.32 Z"/>
    <path class="s" d="M5.9 22.78 A4 4 0 1 0 13.9 22.78 A4 4 0 1 0 5.9 22.78 Z"/>
    <path class="s" d="M5.9 15.22 A4 4 0 1 0 13.9 15.22 A4 4 0 1 0 5.9 15.22 Z"/>
    <path class="s" d="M9.68 8.68 A4 4 0 1 0 17.68 8.68 A4 4 0 1 0 9.68 8.68 Z"/>
    <path class="s" d="M16.22 4.9 A4 4 0 1 0 24.22 4.9 A4 4 0 1 0 16.22 4.9 Z"/>
    <path class="s" d="M23.78 4.9 A4 4 0 1 0 31.78 4.9 A4 4 0 1 0 23.78 4.9 Z"/>
    <path class="s" d="M30.32 8.68 A4 4 0 1 0 38.32 8.68 A4 4 0 1 0 30.32 8.68 Z"/>
    <path class="s" d="M34.1 15.22 A4 4 0 1 0 42.1 15.22 A4 4 0 1 0 34.1 15.22 Z"/>
    </g>
    <g data-part="tassel">
    <path class="s ac" d="M21.6 34 H26.4 L29 45 H19 Z"/>
    </g>`,
  pen: { 12: [18.2, 5.6] },
  parts: { beads: null, tassel: null },
  motion: [
    { verb: "spin", part: "beads", pivot: [24, 19], turns: 0.15, duration: 800, sfx: "rattle" },
    { verb: "ring", part: "tassel", pivot: [24, 34], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
