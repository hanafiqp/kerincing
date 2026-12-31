// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "backpack-hiking", label: "Backpack hiking", group: "Wear & sew", story: "Ready for three days", color: "#2FC274", accent: "#FF8A3D",
  body: "cloth", size: 1.4,
  glass: { front: ["pack"], back: ["roll"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="roll">
    <path class="sh" d="M12.4 3 H35.6 A4.4 4.4 0 0 1 40 7.4 V7.6 A4.4 4.4 0 0 1 35.6 12 H12.4 A4.4 4.4 0 0 1 8 7.6 V7.4 A4.4 4.4 0 0 1 12.4 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.4 3 H35.6 A4.4 4.4 0 0 1 40 7.4 V7.6 A4.4 4.4 0 0 1 35.6 12 H12.4 A4.4 4.4 0 0 1 8 7.6 V7.4 A4.4 4.4 0 0 1 12.4 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pack">
    <path class="sh" d="M12 13 H36 A5 5 0 0 1 41 18 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V18 A5 5 0 0 1 12 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 13 H36 A5 5 0 0 1 41 18 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V18 A5 5 0 0 1 12 13 Z" fill="#2FC274"/>
    <path d="M16 27 H32 A3 3 0 0 1 35 30 V36 A3 3 0 0 1 32 39 H16 A3 3 0 0 1 13 36 V30 A3 3 0 0 1 16 27 Z" fill="#d1f2e0"/>
    <path d="M16 14 L16 21 M32 14 L32 21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="roll">
    <path class="gap" d="M12.4 3 H35.6 A4.4 4.4 0 0 1 40 7.4 V7.6 A4.4 4.4 0 0 1 35.6 12 H12.4 A4.4 4.4 0 0 1 8 7.6 V7.4 A4.4 4.4 0 0 1 12.4 3 Z"/>
    <path d="M12.4 3 H35.6 A4.4 4.4 0 0 1 40 7.4 V7.6 A4.4 4.4 0 0 1 35.6 12 H12.4 A4.4 4.4 0 0 1 8 7.6 V7.4 A4.4 4.4 0 0 1 12.4 3 Z"/>
    </g>
    <g data-part="pack">
    <path class="gap" d="M12 13 H36 A5 5 0 0 1 41 18 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V18 A5 5 0 0 1 12 13 Z"/>
    <path d="M12 13 H36 A5 5 0 0 1 41 18 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V18 A5 5 0 0 1 12 13 Z"/>
    <path class="ko" d="M16 27 H32 A3 3 0 0 1 35 30 V36 A3 3 0 0 1 32 39 H16 A3 3 0 0 1 13 36 V30 A3 3 0 0 1 16 27 Z"/>
    <path class="ko" d="M15.86 14 Q14.16 14 14.16 15.7 L14.16 19.3 Q14.16 21 15.86 21 L16.14 21 Q17.84 21 17.84 19.3 L17.84 15.7 Q17.84 14 16.14 14 Z"/>
    <path class="ko" d="M31.86 14 Q30.16 14 30.16 15.7 L30.16 19.3 Q30.16 21 31.86 21 L32.14 21 Q33.84 21 33.84 19.3 L33.84 15.7 Q33.84 14 32.14 14 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="roll">
    <path class="s ac" d="M12.4 3 H35.6 A4.4 4.4 0 0 1 40 7.4 V7.6 A4.4 4.4 0 0 1 35.6 12 H12.4 A4.4 4.4 0 0 1 8 7.6 V7.4 A4.4 4.4 0 0 1 12.4 3 Z"/>
    </g>
    <g data-part="pack">
    <path class="s" d="M12 13 H36 A5 5 0 0 1 41 18 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V18 A5 5 0 0 1 12 13 Z"/>
    <path class="s lt" d="M16 27 H32 A3 3 0 0 1 35 30 V36 A3 3 0 0 1 32 39 H16 A3 3 0 0 1 13 36 V30 A3 3 0 0 1 16 27 Z"/>
    <path d="M16 14 L16 21 M32 14 L32 21"/>
    </g>
    </g>`,
  pen: { 1: [33.2, 7.4] },
  parts: { all: null, roll: "all", pack: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "rustle" },
  ],
};
