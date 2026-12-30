// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-tape", label: "Video tape", group: "Photo & video", story: "Rewinds with a whirr", color: "#8B5CF6",
  body: "plastic", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tape">
    <path class="sh" d="M8 8 H40 A4.4 4.4 0 0 1 44.4 12.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V12.4 A4.4 4.4 0 0 1 8 8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 8 H40 A4.4 4.4 0 0 1 44.4 12.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V12.4 A4.4 4.4 0 0 1 8 8 Z" fill="#8B5CF6"/>
    <path d="M11 14 H37 A2.4 2.4 0 0 1 39.4 16.4 V24.6 A2.4 2.4 0 0 1 37 27 H11 A2.4 2.4 0 0 1 8.6 24.6 V16.4 A2.4 2.4 0 0 1 11 14 Z" fill="#e5dbfd"/>
    <path d="M13 33.6 L35 33.6" fill="none" stroke="#6b49c3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15.6" cy="20.4" r="3.6" fill="#6b49c3"/>
    <circle cx="32.4" cy="20.4" r="3.6" fill="#6b49c3"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tape">
    <path class="gap" d="M8 8 H40 A4.4 4.4 0 0 1 44.4 12.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V12.4 A4.4 4.4 0 0 1 8 8 Z"/>
    <path d="M8 8 H40 A4.4 4.4 0 0 1 44.4 12.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V12.4 A4.4 4.4 0 0 1 8 8 Z"/>
    <path class="ko" d="M11 14 H37 A2.4 2.4 0 0 1 39.4 16.4 V24.6 A2.4 2.4 0 0 1 37 27 H11 A2.4 2.4 0 0 1 8.6 24.6 V16.4 A2.4 2.4 0 0 1 11 14 Z"/>
    <path class="ko" d="M13 33.7 Q13 35 14.3 35 L33.7 35 Q35 35 35 33.7 L35 33.5 Q35 32.2 33.7 32.2 L14.3 32.2 Q13 32.2 13 33.5 Z"/>
    <circle class="ko" cx="15.6" cy="20.4" r="3.6"/>
    <circle class="ko" cx="32.4" cy="20.4" r="3.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tape">
    <path class="s" d="M8 8 H40 A4.4 4.4 0 0 1 44.4 12.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V12.4 A4.4 4.4 0 0 1 8 8 Z"/>
    <path class="s lt" d="M11 14 H37 A2.4 2.4 0 0 1 39.4 16.4 V24.6 A2.4 2.4 0 0 1 37 27 H11 A2.4 2.4 0 0 1 8.6 24.6 V16.4 A2.4 2.4 0 0 1 11 14 Z"/>
    <path d="M13 33.6 L35 33.6"/>
    <circle class="dot" cx="15.6" cy="20.4" r="3.06"/>
    <circle class="dot" cx="32.4" cy="20.4" r="3.06"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, tape: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 3, cycles: 5, tone: "none", sfx: "motor" },
  ],
};
