// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-square", label: "Bell square", group: "Basic squares", story: "Button presses, bell rings", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M18.38 26.66 V22.06 A5.62 5.62 0 0 1 29.62 22.06 V26.66 L31.44 28.8 A1.02 1.02 0 0 1 30.68 30.48 H17.32 A1.02 1.02 0 0 1 16.56 28.8 Z" fill="#ffedce"/>
    <path d="M21.66 32.26 H26.34 A2.34 2.34 0 0 1 21.66 32.26 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.38 26.66 V22.06 A5.62 5.62 0 0 1 29.62 22.06 V26.66 L31.44 28.8 A1.02 1.02 0 0 1 30.68 30.48 H17.32 A1.02 1.02 0 0 1 16.56 28.8 Z"/>
    <path class="ko" d="M21.66 32.26 H26.34 A2.34 2.34 0 0 1 21.66 32.26 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M18.38 26.66 V22.06 A5.62 5.62 0 0 1 29.62 22.06 V26.66 L31.44 28.8 A1.02 1.02 0 0 1 30.68 30.48 H17.32 A1.02 1.02 0 0 1 16.56 28.8 Z"/>
    <path class="s lt" d="M21.66 32.26 H26.34 A2.34 2.34 0 0 1 21.66 32.26 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
