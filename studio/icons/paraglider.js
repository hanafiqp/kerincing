// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paraglider", label: "Paraglider", group: "Aircraft", story: "Floats down slowly", color: "#FF5C93", accent: "#7C8DB5",
  body: "cloth", size: 1,
  glass: { front: ["wing"], back: ["lines", "person"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wing">
    <path class="sh" d="M3 20 C5 9 13 4 24 4 C35 4 43 9 45 20 C39 15.6 33 14 24 14 C15 14 9 15.6 3 20 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M3 20 C5 9 13 4 24 4 C35 4 43 9 45 20 C39 15.6 33 14 24 14 C15 14 9 15.6 3 20 Z" fill="#FF5C93"/>
    <path d="M16 6.6 L17 13 M32 6.6 L31 13" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lines">
    <path class="sh" d="M4.98 21.23 A1.6 1.6 0 0 1 7.02 18.77 L22.62 31.77 A1.6 1.6 0 0 1 20.58 34.23 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4.98 21.23 A1.6 1.6 0 0 1 7.02 18.77 L22.62 31.77 A1.6 1.6 0 0 1 20.58 34.23 Z" fill="#7C8DB5"/>
    <path class="sh" d="M40.98 18.77 A1.6 1.6 0 0 1 43.02 21.23 L27.42 34.23 A1.6 1.6 0 0 1 25.38 31.77 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M40.98 18.77 A1.6 1.6 0 0 1 43.02 21.23 L27.42 34.23 A1.6 1.6 0 0 1 25.38 31.77 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="person">
    <path class="sh" d="M20 33 A4 4 0 1 0 28 33 A4 4 0 1 0 20 33 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M20 33 A4 4 0 1 0 28 33 A4 4 0 1 0 20 33 Z" fill="#4A90FF"/>
    <path class="sh" d="M22.6 36.4 H25.4 A3 3 0 0 1 28.4 39.4 V41.8 A3 3 0 0 1 25.4 44.8 H22.6 A3 3 0 0 1 19.6 41.8 V39.4 A3 3 0 0 1 22.6 36.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M22.6 36.4 H25.4 A3 3 0 0 1 28.4 39.4 V41.8 A3 3 0 0 1 25.4 44.8 H22.6 A3 3 0 0 1 19.6 41.8 V39.4 A3 3 0 0 1 22.6 36.4 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wing">
    <path class="gap" d="M3 20 C5 9 13 4 24 4 C35 4 43 9 45 20 C39 15.6 33 14 24 14 C15 14 9 15.6 3 20 Z"/>
    <path d="M3 20 C5 9 13 4 24 4 C35 4 43 9 45 20 C39 15.6 33 14 24 14 C15 14 9 15.6 3 20 Z"/>
    <path class="ko" d="M15.9 6.62 Q14.61 6.82 14.81 8.1 L15.41 11.93 Q15.61 13.22 16.9 13.02 L17.1 12.98 Q18.39 12.78 18.19 11.5 L17.59 7.67 Q17.39 6.38 16.1 6.58 Z"/>
    <path class="ko" d="M31.9 6.58 Q30.61 6.38 30.41 7.67 L29.81 11.5 Q29.61 12.78 30.9 12.98 L31.1 13.02 Q32.39 13.22 32.59 11.93 L33.19 8.1 Q33.39 6.82 32.1 6.62 Z"/>
    </g>
    <g data-part="lines">
    <path class="gap" d="M4.98 21.23 A1.6 1.6 0 0 1 7.02 18.77 L22.62 31.77 A1.6 1.6 0 0 1 20.58 34.23 Z"/>
    <path d="M4.98 21.23 A1.6 1.6 0 0 1 7.02 18.77 L22.62 31.77 A1.6 1.6 0 0 1 20.58 34.23 Z"/>
    <path class="gap" d="M40.98 18.77 A1.6 1.6 0 0 1 43.02 21.23 L27.42 34.23 A1.6 1.6 0 0 1 25.38 31.77 Z"/>
    <path d="M40.98 18.77 A1.6 1.6 0 0 1 43.02 21.23 L27.42 34.23 A1.6 1.6 0 0 1 25.38 31.77 Z"/>
    </g>
    <g data-part="person">
    <path class="gap" d="M20 33 A4 4 0 1 0 28 33 A4 4 0 1 0 20 33 Z"/>
    <path d="M20 33 A4 4 0 1 0 28 33 A4 4 0 1 0 20 33 Z"/>
    <path class="gap" d="M22.6 36.4 H25.4 A3 3 0 0 1 28.4 39.4 V41.8 A3 3 0 0 1 25.4 44.8 H22.6 A3 3 0 0 1 19.6 41.8 V39.4 A3 3 0 0 1 22.6 36.4 Z"/>
    <path d="M22.6 36.4 H25.4 A3 3 0 0 1 28.4 39.4 V41.8 A3 3 0 0 1 25.4 44.8 H22.6 A3 3 0 0 1 19.6 41.8 V39.4 A3 3 0 0 1 22.6 36.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wing">
    <path class="s" d="M3 20 C5 9 13 4 24 4 C35 4 43 9 45 20 C39 15.6 33 14 24 14 C15 14 9 15.6 3 20 Z"/>
    <path d="M16 6.6 L17 13 M32 6.6 L31 13"/>
    </g>
    <g data-part="lines">
    <path class="s ac" d="M4.98 21.23 A1.6 1.6 0 0 1 7.02 18.77 L22.62 31.77 A1.6 1.6 0 0 1 20.58 34.23 Z"/>
    <path class="s ac" d="M40.98 18.77 A1.6 1.6 0 0 1 43.02 21.23 L27.42 34.23 A1.6 1.6 0 0 1 25.38 31.77 Z"/>
    </g>
    <g data-part="person">
    <path class="s ac" d="M20 33 A4 4 0 1 0 28 33 A4 4 0 1 0 20 33 Z"/>
    <path class="s ac" d="M22.6 36.4 H25.4 A3 3 0 0 1 28.4 39.4 V41.8 A3 3 0 0 1 25.4 44.8 H22.6 A3 3 0 0 1 19.6 41.8 V39.4 A3 3 0 0 1 22.6 36.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [44, 7.1], 2: "M5.92 19.94 L21.68 33.06", 3: "M42.08 19.94 L26.32 33.06", 5: "M24 37.71 L24 40.6 L20.9 40.6" },
  parts: { all: null, wing: "all", lines: "all", person: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 9, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
