// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "circuit-breaker", label: "Circuit breaker", group: "API & keys", story: "Opens before it burns", color: "#FF8A3D", accent: "#26315C",
  body: "ui", size: 0.5,
  glass: { front: ["lever"], back: ["wires", "posts", "spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wires">
    <path class="sh" d="M2.8 35.3 A2.3 2.3 0 0 1 2.8 30.7 L11 30.7 A2.3 2.3 0 0 1 11 35.3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M2.8 35.3 A2.3 2.3 0 0 1 2.8 30.7 L11 30.7 A2.3 2.3 0 0 1 11 35.3 Z" fill="#7C8DB5"/>
    <path class="sh" d="M37 35.3 A2.3 2.3 0 0 1 37 30.7 L45.2 30.7 A2.3 2.3 0 0 1 45.2 35.3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37 35.3 A2.3 2.3 0 0 1 37 30.7 L45.2 30.7 A2.3 2.3 0 0 1 45.2 35.3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="posts">
    <path class="sh" d="M6.6 33 A5.4 5.4 0 1 0 17.4 33 A5.4 5.4 0 1 0 6.6 33 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M6.6 33 A5.4 5.4 0 1 0 17.4 33 A5.4 5.4 0 1 0 6.6 33 Z" fill="#26315C"/>
    <path class="sh" d="M30.6 33 A5.4 5.4 0 1 0 41.4 33 A5.4 5.4 0 1 0 30.6 33 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M30.6 33 A5.4 5.4 0 1 0 41.4 33 A5.4 5.4 0 1 0 30.6 33 Z" fill="#26315C"/>
    </g>
    <g data-part="lever">
    <path class="sh" d="M13.98 34.98 A2.8 2.8 0 0 1 10.02 31.02 L31.02 10.02 A2.8 2.8 0 0 1 34.98 13.98 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.98 34.98 A2.8 2.8 0 0 1 10.02 31.02 L31.02 10.02 A2.8 2.8 0 0 1 34.98 13.98 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M39.74 6.14 Q40.16 4.8 39.28 5.89 L33.84 12.64 Q32.96 13.73 34.36 13.73 L36.17 13.73 Q37.57 13.73 37.15 15.06 L36.26 17.86 Q35.84 19.2 36.72 18.11 L42.16 11.36 Q43.04 10.27 41.64 10.27 L39.83 10.27 Q38.43 10.27 38.85 8.94 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M39.74 6.14 Q40.16 4.8 39.28 5.89 L33.84 12.64 Q32.96 13.73 34.36 13.73 L36.17 13.73 Q37.57 13.73 37.15 15.06 L36.26 17.86 Q35.84 19.2 36.72 18.11 L42.16 11.36 Q43.04 10.27 41.64 10.27 L39.83 10.27 Q38.43 10.27 38.85 8.94 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wires">
    <path class="gap" d="M2.8 35.3 A2.3 2.3 0 0 1 2.8 30.7 L11 30.7 A2.3 2.3 0 0 1 11 35.3 Z"/>
    <path d="M2.8 35.3 A2.3 2.3 0 0 1 2.8 30.7 L11 30.7 A2.3 2.3 0 0 1 11 35.3 Z"/>
    <path class="gap" d="M37 35.3 A2.3 2.3 0 0 1 37 30.7 L45.2 30.7 A2.3 2.3 0 0 1 45.2 35.3 Z"/>
    <path d="M37 35.3 A2.3 2.3 0 0 1 37 30.7 L45.2 30.7 A2.3 2.3 0 0 1 45.2 35.3 Z"/>
    </g>
    <g data-part="posts">
    <path class="gap" d="M6.6 33 A5.4 5.4 0 1 0 17.4 33 A5.4 5.4 0 1 0 6.6 33 Z"/>
    <path d="M6.6 33 A5.4 5.4 0 1 0 17.4 33 A5.4 5.4 0 1 0 6.6 33 Z"/>
    <path class="gap" d="M30.6 33 A5.4 5.4 0 1 0 41.4 33 A5.4 5.4 0 1 0 30.6 33 Z"/>
    <path d="M30.6 33 A5.4 5.4 0 1 0 41.4 33 A5.4 5.4 0 1 0 30.6 33 Z"/>
    </g>
    <g data-part="lever">
    <path class="gap" d="M13.98 34.98 A2.8 2.8 0 0 1 10.02 31.02 L31.02 10.02 A2.8 2.8 0 0 1 34.98 13.98 Z"/>
    <path d="M13.98 34.98 A2.8 2.8 0 0 1 10.02 31.02 L31.02 10.02 A2.8 2.8 0 0 1 34.98 13.98 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M39.74 6.14 Q40.16 4.8 39.28 5.89 L33.84 12.64 Q32.96 13.73 34.36 13.73 L36.17 13.73 Q37.57 13.73 37.15 15.06 L36.26 17.86 Q35.84 19.2 36.72 18.11 L42.16 11.36 Q43.04 10.27 41.64 10.27 L39.83 10.27 Q38.43 10.27 38.85 8.94 Z"/>
    <path d="M39.74 6.14 Q40.16 4.8 39.28 5.89 L33.84 12.64 Q32.96 13.73 34.36 13.73 L36.17 13.73 Q37.57 13.73 37.15 15.06 L36.26 17.86 Q35.84 19.2 36.72 18.11 L42.16 11.36 Q43.04 10.27 41.64 10.27 L39.83 10.27 Q38.43 10.27 38.85 8.94 Z"/>
    </g>`,
  line: `
    <g data-part="wires">
    <path class="s ac" d="M2.8 35.3 A2.3 2.3 0 0 1 2.8 30.7 L11 30.7 A2.3 2.3 0 0 1 11 35.3 Z"/>
    <path class="s ac" d="M37 35.3 A2.3 2.3 0 0 1 37 30.7 L45.2 30.7 A2.3 2.3 0 0 1 45.2 35.3 Z"/>
    </g>
    <g data-part="posts">
    <path class="s ac" d="M6.6 33 A5.4 5.4 0 1 0 17.4 33 A5.4 5.4 0 1 0 6.6 33 Z"/>
    <path class="s ac" d="M30.6 33 A5.4 5.4 0 1 0 41.4 33 A5.4 5.4 0 1 0 30.6 33 Z"/>
    </g>
    <g data-part="lever">
    <path class="s" d="M13.98 34.98 A2.8 2.8 0 0 1 10.02 31.02 L31.02 10.02 A2.8 2.8 0 0 1 34.98 13.98 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M39.74 6.14 Q40.16 4.8 39.28 5.89 L33.84 12.64 Q32.96 13.73 34.36 13.73 L36.17 13.73 Q37.57 13.73 37.15 15.06 L36.26 17.86 Q35.84 19.2 36.72 18.11 L42.16 11.36 Q43.04 10.27 41.64 10.27 L39.83 10.27 Q38.43 10.27 38.85 8.94 Z"/>
    </g>`,
  pen: { 0: "M2 33 L11.8 33", 1: "M36.2 33 L46 33", 4: "M11.08 33.92 L33.92 11.08" },
  parts: { wires: null, posts: null, lever: null, spark: null },
  motion: [
    { verb: "ring", part: "lever", pivot: [12, 33], amp: 14, cycles: 1, tone: "none", sfx: "off" },
  ],
};
