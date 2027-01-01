// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hacksaw", label: "Hacksaw", group: "Outdoors & workshop", story: "Back and forth", color: "#FF8A3D", accent: "#7C8DB5",
  body: "metal", size: 1,
  glass: { front: ["grip"], back: ["frame", "blade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="frame">
    <path class="sh" d="M6.3 27 Q8.3 27 8.3 25 L8.3 16.3 Q8.3 12.3 12.3 12.3 L26.7 12.3 Q30.7 12.3 30.7 16.3 L30.7 25 Q30.7 27 32.7 27 L33.3 27 Q35.3 27 35.3 25 L35.3 11.7 Q35.3 7.7 31.3 7.7 L7.7 7.7 Q3.7 7.7 3.7 11.7 L3.7 25 Q3.7 27 5.7 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.3 27 Q8.3 27 8.3 25 L8.3 16.3 Q8.3 12.3 12.3 12.3 L26.7 12.3 Q30.7 12.3 30.7 16.3 L30.7 25 Q30.7 27 32.7 27 L33.3 27 Q35.3 27 35.3 25 L35.3 11.7 Q35.3 7.7 31.3 7.7 L7.7 7.7 Q3.7 7.7 3.7 11.7 L3.7 25 Q3.7 27 5.7 27 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="blade">
    <path class="sh" d="M4 25 H34 V31 L31 28.6 L28 31 L25 28.6 L22 31 L19 28.6 L16 31 L13 28.6 L10 31 L7 28.6 L4 31 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M4 25 H34 V31 L31 28.6 L28 31 L25 28.6 L22 31 L19 28.6 L16 31 L13 28.6 L10 31 L7 28.6 L4 31 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="grip">
    <path class="sh" d="M34 8 H40 A5 5 0 0 1 45 13 V29 A6 6 0 0 1 39 35 H34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34 8 H40 A5 5 0 0 1 45 13 V29 A6 6 0 0 1 39 35 H34 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="frame">
    <path class="gap" d="M6.3 27 Q8.3 27 8.3 25 L8.3 16.3 Q8.3 12.3 12.3 12.3 L26.7 12.3 Q30.7 12.3 30.7 16.3 L30.7 25 Q30.7 27 32.7 27 L33.3 27 Q35.3 27 35.3 25 L35.3 11.7 Q35.3 7.7 31.3 7.7 L7.7 7.7 Q3.7 7.7 3.7 11.7 L3.7 25 Q3.7 27 5.7 27 Z"/>
    <path d="M6.3 27 Q8.3 27 8.3 25 L8.3 16.3 Q8.3 12.3 12.3 12.3 L26.7 12.3 Q30.7 12.3 30.7 16.3 L30.7 25 Q30.7 27 32.7 27 L33.3 27 Q35.3 27 35.3 25 L35.3 11.7 Q35.3 7.7 31.3 7.7 L7.7 7.7 Q3.7 7.7 3.7 11.7 L3.7 25 Q3.7 27 5.7 27 Z"/>
    </g>
    <g data-part="blade">
    <path class="gap" d="M4 25 H34 V31 L31 28.6 L28 31 L25 28.6 L22 31 L19 28.6 L16 31 L13 28.6 L10 31 L7 28.6 L4 31 Z"/>
    <path d="M4 25 H34 V31 L31 28.6 L28 31 L25 28.6 L22 31 L19 28.6 L16 31 L13 28.6 L10 31 L7 28.6 L4 31 Z"/>
    </g>
    <g data-part="grip">
    <path class="gap" d="M34 8 H40 A5 5 0 0 1 45 13 V29 A6 6 0 0 1 39 35 H34 Z"/>
    <path d="M34 8 H40 A5 5 0 0 1 45 13 V29 A6 6 0 0 1 39 35 H34 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="frame">
    <path class="s ac" d="M6.3 27 Q8.3 27 8.3 25 L8.3 16.3 Q8.3 12.3 12.3 12.3 L26.7 12.3 Q30.7 12.3 30.7 16.3 L30.7 25 Q30.7 27 32.7 27 L33.3 27 Q35.3 27 35.3 25 L35.3 11.7 Q35.3 7.7 31.3 7.7 L7.7 7.7 Q3.7 7.7 3.7 11.7 L3.7 25 Q3.7 27 5.7 27 Z"/>
    </g>
    <g data-part="blade">
    <path class="s ac" d="M4 25 H34 V31 L31 28.6 L28 31 L25 28.6 L22 31 L19 28.6 L16 31 L13 28.6 L10 31 L7 28.6 L4 31 Z"/>
    </g>
    <g data-part="grip">
    <path class="s" d="M34 8 H40 A5 5 0 0 1 45 13 V29 A6 6 0 0 1 39 35 H34 Z"/>
    </g>
    </g>`,
  pen: { 0: "M6 27 L6 15 Q6 10 11 10 L28 10 Q33 10 33 15 L33 27", 1: [14.6, 6.2], 2: [15.2, 6.2] },
  parts: { all: null, frame: "all", blade: "all", grip: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-4, 0], hold: 50, sfx: "rasp" },
  ],
};
