// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hang-glider", label: "Hang glider", group: "Aircraft", story: "Run, run, and jump", color: "#FF8A3D", accent: "#26315C",
  body: "cloth", size: 2,
  glass: { front: ["sail"], back: ["frame", "pilot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sail">
    <path class="sh" d="M24 4 C27 4 45 18 46 24 C38 21 33 22 31 25 C28 21 20 21 17 25 C15 22 10 21 2 24 C3 18 21 4 24 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 4 C27 4 45 18 46 24 C38 21 33 22 31 25 C28 21 20 21 17 25 C15 22 10 21 2 24 C3 18 21 4 24 4 Z" fill="#FF8A3D"/>
    <path d="M24 6 L24 20" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="frame">
    <path class="sh" d="M22.57 19.28 A1.6 1.6 0 0 1 25.43 20.72 L17.43 36.72 A1.6 1.6 0 0 1 14.57 35.28 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M22.57 19.28 A1.6 1.6 0 0 1 25.43 20.72 L17.43 36.72 A1.6 1.6 0 0 1 14.57 35.28 Z" fill="#26315C"/>
    <path class="sh" d="M22.57 20.72 A1.6 1.6 0 0 1 25.43 19.28 L33.43 35.28 A1.6 1.6 0 0 1 30.57 36.72 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M22.57 20.72 A1.6 1.6 0 0 1 25.43 19.28 L33.43 35.28 A1.6 1.6 0 0 1 30.57 36.72 Z" fill="#26315C"/>
    <path class="sh" d="M15 38.1 A1.7 1.7 0 0 1 15 34.7 L33 34.7 A1.7 1.7 0 0 1 33 38.1 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M15 38.1 A1.7 1.7 0 0 1 15 34.7 L33 34.7 A1.7 1.7 0 0 1 33 38.1 Z" fill="#26315C"/>
    </g>
    <g data-part="pilot">
    <path class="sh" d="M9.1 31.6 A3.9 3.9 0 1 0 16.9 31.6 A3.9 3.9 0 1 0 9.1 31.6 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M9.1 31.6 A3.9 3.9 0 1 0 16.9 31.6 A3.9 3.9 0 1 0 9.1 31.6 Z" fill="#26315C"/>
    <path class="sh" d="M16.79 34.41 A2.7 2.7 0 0 1 19.21 29.59 L39.21 39.59 A2.7 2.7 0 0 1 36.79 44.41 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M16.79 34.41 A2.7 2.7 0 0 1 19.21 29.59 L39.21 39.59 A2.7 2.7 0 0 1 36.79 44.41 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sail">
    <path class="gap" d="M24 4 C27 4 45 18 46 24 C38 21 33 22 31 25 C28 21 20 21 17 25 C15 22 10 21 2 24 C3 18 21 4 24 4 Z"/>
    <path d="M24 4 C27 4 45 18 46 24 C38 21 33 22 31 25 C28 21 20 21 17 25 C15 22 10 21 2 24 C3 18 21 4 24 4 Z"/>
    <path class="ko" d="M23.87 6 Q22.27 6 22.27 7.6 L22.27 18.4 Q22.27 20 23.87 20 L24.13 20 Q25.73 20 25.73 18.4 L25.73 7.6 Q25.73 6 24.13 6 Z"/>
    </g>
    <g data-part="frame">
    <path class="gap" d="M22.57 19.28 A1.6 1.6 0 0 1 25.43 20.72 L17.43 36.72 A1.6 1.6 0 0 1 14.57 35.28 Z"/>
    <path d="M22.57 19.28 A1.6 1.6 0 0 1 25.43 20.72 L17.43 36.72 A1.6 1.6 0 0 1 14.57 35.28 Z"/>
    <path class="gap" d="M22.57 20.72 A1.6 1.6 0 0 1 25.43 19.28 L33.43 35.28 A1.6 1.6 0 0 1 30.57 36.72 Z"/>
    <path d="M22.57 20.72 A1.6 1.6 0 0 1 25.43 19.28 L33.43 35.28 A1.6 1.6 0 0 1 30.57 36.72 Z"/>
    <path class="gap" d="M15 38.1 A1.7 1.7 0 0 1 15 34.7 L33 34.7 A1.7 1.7 0 0 1 33 38.1 Z"/>
    <path d="M15 38.1 A1.7 1.7 0 0 1 15 34.7 L33 34.7 A1.7 1.7 0 0 1 33 38.1 Z"/>
    </g>
    <g data-part="pilot">
    <path class="gap" d="M9.1 31.6 A3.9 3.9 0 1 0 16.9 31.6 A3.9 3.9 0 1 0 9.1 31.6 Z"/>
    <path d="M9.1 31.6 A3.9 3.9 0 1 0 16.9 31.6 A3.9 3.9 0 1 0 9.1 31.6 Z"/>
    <path class="gap" d="M16.79 34.41 A2.7 2.7 0 0 1 19.21 29.59 L39.21 39.59 A2.7 2.7 0 0 1 36.79 44.41 Z"/>
    <path d="M16.79 34.41 A2.7 2.7 0 0 1 19.21 29.59 L39.21 39.59 A2.7 2.7 0 0 1 36.79 44.41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sail">
    <path class="s" d="M24 4 C27 4 45 18 46 24 C38 21 33 22 31 25 C28 21 20 21 17 25 C15 22 10 21 2 24 C3 18 21 4 24 4 Z"/>
    <path d="M24 6 L24 20"/>
    </g>
    <g data-part="frame">
    <path class="s ac" d="M22.57 19.28 A1.6 1.6 0 0 1 25.43 20.72 L17.43 36.72 A1.6 1.6 0 0 1 14.57 35.28 Z"/>
    <path class="s ac" d="M22.57 20.72 A1.6 1.6 0 0 1 25.43 19.28 L33.43 35.28 A1.6 1.6 0 0 1 30.57 36.72 Z"/>
    <path class="s ac" d="M15 38.1 A1.7 1.7 0 0 1 15 34.7 L33 34.7 A1.7 1.7 0 0 1 33 38.1 Z"/>
    </g>
    <g data-part="pilot">
    <path class="s ac" d="M9.1 31.6 A3.9 3.9 0 1 0 16.9 31.6 A3.9 3.9 0 1 0 9.1 31.6 Z"/>
    <path class="s ac" d="M16.79 34.41 A2.7 2.7 0 0 1 19.21 29.59 L39.21 39.59 A2.7 2.7 0 0 1 36.79 44.41 Z"/>
    </g>
    </g>`,
  pen: { 0: [9.2, 7.4], 2: "M24.04 19.91 L15.96 36.09", 3: "M23.96 19.91 L32.04 36.09", 4: "M14.8 36.4 L33.2 36.4", 6: "M16.93 31.46 L39.07 42.54" },
  parts: { all: null, sail: "all", frame: "all", pilot: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 7, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
