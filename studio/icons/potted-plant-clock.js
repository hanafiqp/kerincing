// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "potted-plant-clock", label: "Potted plant clock", group: "Plant & pet actions", story: "Leaves stir, hands tick", color: "#E9774A", accent: "#B98CFF", accent2: "#4CBF5A",
  body: "plant", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="leafL">
    <path d="M22.5 28 C14 29.5 7 22.5 5.5 13.5 C14 13.5 21 18.5 22.5 28 Z" fill="#2F9A3F"/>
    <path class="dt" d="M20.5 26 Q14 21 9 16" fill="none" stroke="#4CBF5A" stroke-width="1.2" stroke-linecap="round"/>
    </g>
    <g data-part="leafR">
    <path d="M25.5 28 C34 29.5 41 22.5 42.5 13.5 C34 13.5 27 18.5 25.5 28 Z" fill="#2F9A3F"/>
    <path class="dt" d="M27.5 26 Q34 21 39 16" fill="none" stroke="#4CBF5A" stroke-width="1.2" stroke-linecap="round"/>
    </g>
    <g data-part="leafC">
    <path d="M24 28.5 C17.5 23 17.5 11 24 4.5 C30.5 11 30.5 23 24 28.5 Z" fill="#4CBF5A"/>
    <path class="dt" d="M24 26 V10" fill="none" stroke="#2F9A3F" stroke-width="1.2" stroke-linecap="round"/>
    </g>
    <path class="sh" d="M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z" fill="#C2562D" transform="translate(0 0)"/>
    <path d="M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z" fill="#E9774A"/>
    <path class="sh" d="M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z" fill="#C2562D" transform="translate(0 1.2)"/>
    <path d="M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z" fill="#E9774A"/>
    <rect class="hl" x="17" y="35" width="1.8" height="6" rx=".9" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="leafL">
    <path d="M22.5 28 C14 29.5 7 22.5 5.5 13.5 C14 13.5 21 18.5 22.5 28 Z"/>
    </g>
    <g data-part="leafR">
    <path d="M25.5 28 C34 29.5 41 22.5 42.5 13.5 C34 13.5 27 18.5 25.5 28 Z"/>
    </g>
    <g data-part="leafC">
    <path class="gap" d="M24 28.5 C17.5 23 17.5 11 24 4.5 C30.5 11 30.5 23 24 28.5 Z"/>
    <path d="M24 28.5 C17.5 23 17.5 11 24 4.5 C30.5 11 30.5 23 24 28.5 Z"/>
    </g>
    <path class="gap" d="M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z"/>
    <path d="M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z"/>
    <path class="gap" d="M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z"/>
    <path d="M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="leafL">
    <path class="s a2" d="M22.5 28 C14 29.5 7 22.5 5.5 13.5 C14 13.5 21 18.5 22.5 28 Z"/>
    </g>
    <g data-part="leafR">
    <path class="s a2" d="M25.5 28 C34 29.5 41 22.5 42.5 13.5 C34 13.5 27 18.5 25.5 28 Z"/>
    </g>
    <g data-part="leafC">
    <path class="s a2" d="M24 28.5 C17.5 23 17.5 11 24 4.5 C30.5 11 30.5 23 24 28.5 Z"/>
    </g>
    <path class="s" d="M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z"/>
    <path class="s" d="M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M21.89 26.61 L18.39 24.16 Q14.89 21.72 11.87 18.7 L6.99 13.84", 1: "M26.11 26.61 L29.61 24.16 Q33.11 21.72 36.13 18.7 L41.01 13.84", 3: [39.2, 6.2], 4: "M11.3 30.25 L36.7 30.25", 5: [48.2, 6.2] },
  parts: { base: null, leafL: "base", leafR: "base", leafC: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
