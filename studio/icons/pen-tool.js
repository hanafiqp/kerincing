// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pen-tool", label: "Pen tool", group: "Drawing tools", story: "Nib pulls a curve", color: "#4B5BD6", accent: "#FFB52E",
  body: "metal", size: 0.4,
  glass: { front: ["nib"], back: ["foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nib">
    <path class="sh" d="M22.37 5.52 Q24 3 25.63 5.52 L35.37 20.48 Q37 23 35.66 25.68 L31.63 33.75 Q31 35 29.6 35 L18.4 35 Q17 35 16.37 33.75 L12.34 25.68 Q11 23 12.63 20.48 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M22.37 5.52 Q24 3 25.63 5.52 L35.37 20.48 Q37 23 35.66 25.68 L31.63 33.75 Q31 35 29.6 35 L18.4 35 Q17 35 16.37 33.75 L12.34 25.68 Q11 23 12.63 20.48 Z" fill="#4B5BD6"/>
    <path d="M24 9 L24 19" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="22.4" r="3.4" fill="#fff"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M17.2 37.6 H30.8 A2.6 2.6 0 0 1 33.4 40.2 V42 A2.6 2.6 0 0 1 30.8 44.6 H17.2 A2.6 2.6 0 0 1 14.6 42 V40.2 A2.6 2.6 0 0 1 17.2 37.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17.2 37.6 H30.8 A2.6 2.6 0 0 1 33.4 40.2 V42 A2.6 2.6 0 0 1 30.8 44.6 H17.2 A2.6 2.6 0 0 1 14.6 42 V40.2 A2.6 2.6 0 0 1 17.2 37.6 Z" fill="#FFB52E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nib">
    <path class="gap" d="M22.37 5.52 Q24 3 25.63 5.52 L35.37 20.48 Q37 23 35.66 25.68 L31.63 33.75 Q31 35 29.6 35 L18.4 35 Q17 35 16.37 33.75 L12.34 25.68 Q11 23 12.63 20.48 Z"/>
    <path d="M22.37 5.52 Q24 3 25.63 5.52 L35.37 20.48 Q37 23 35.66 25.68 L31.63 33.75 Q31 35 29.6 35 L18.4 35 Q17 35 16.37 33.75 L12.34 25.68 Q11 23 12.63 20.48 Z"/>
    <path class="ko" d="M23.9 9 Q22.6 9 22.6 10.3 L22.6 17.7 Q22.6 19 23.9 19 L24.1 19 Q25.4 19 25.4 17.7 L25.4 10.3 Q25.4 9 24.1 9 Z"/>
    <circle class="ko" cx="24" cy="22.4" r="3.4"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M17.2 37.6 H30.8 A2.6 2.6 0 0 1 33.4 40.2 V42 A2.6 2.6 0 0 1 30.8 44.6 H17.2 A2.6 2.6 0 0 1 14.6 42 V40.2 A2.6 2.6 0 0 1 17.2 37.6 Z"/>
    <path d="M17.2 37.6 H30.8 A2.6 2.6 0 0 1 33.4 40.2 V42 A2.6 2.6 0 0 1 30.8 44.6 H17.2 A2.6 2.6 0 0 1 14.6 42 V40.2 A2.6 2.6 0 0 1 17.2 37.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nib">
    <path class="s" d="M22.37 5.52 Q24 3 25.63 5.52 L35.37 20.48 Q37 23 35.66 25.68 L31.63 33.75 Q31 35 29.6 35 L18.4 35 Q17 35 16.37 33.75 L12.34 25.68 Q11 23 12.63 20.48 Z"/>
    <path d="M24 9 L24 19"/>
    <circle class="dot" cx="24" cy="22.4" r="2.89"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M17.2 37.6 H30.8 A2.6 2.6 0 0 1 33.4 40.2 V42 A2.6 2.6 0 0 1 30.8 44.6 H17.2 A2.6 2.6 0 0 1 14.6 42 V40.2 A2.6 2.6 0 0 1 17.2 37.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [11, 6.3] },
  parts: { all: null, nib: "all", foot: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 12, cycles: 1, tone: "none", sfx: "rasp" },
  ],
};
