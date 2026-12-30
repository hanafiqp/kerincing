// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-square", label: "Cart square", group: "Basic squares", story: "Button presses, cart rolls", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M14.88 16.2 A1.22 1.22 0 0 1 16.1 14.98 H17.7 A1.88 1.88 0 0 1 19.48 16.3 L19.96 17.9 H31.52 A1.6 1.6 0 0 1 33.08 19.86 L31.7 25.4 A2.34 2.34 0 0 1 29.4 27.2 H22.12 A2.34 2.34 0 0 1 19.86 25.5 L17.6 17.42 H16.1 A1.22 1.22 0 0 1 14.88 16.2 Z" fill="#d5e9ff"/>
    <path d="M20.1 31 A2.1 2.1 0 1 0 24.3 31 A2.1 2.1 0 1 0 20.1 31 Z" fill="#d5e9ff"/>
    <path d="M27.1 31 A2.1 2.1 0 1 0 31.3 31 A2.1 2.1 0 1 0 27.1 31 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.88 16.2 A1.22 1.22 0 0 1 16.1 14.98 H17.7 A1.88 1.88 0 0 1 19.48 16.3 L19.96 17.9 H31.52 A1.6 1.6 0 0 1 33.08 19.86 L31.7 25.4 A2.34 2.34 0 0 1 29.4 27.2 H22.12 A2.34 2.34 0 0 1 19.86 25.5 L17.6 17.42 H16.1 A1.22 1.22 0 0 1 14.88 16.2 Z"/>
    <path class="ko" d="M20.1 31 A2.1 2.1 0 1 0 24.3 31 A2.1 2.1 0 1 0 20.1 31 Z"/>
    <path class="ko" d="M27.1 31 A2.1 2.1 0 1 0 31.3 31 A2.1 2.1 0 1 0 27.1 31 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.88 16.2 A1.22 1.22 0 0 1 16.1 14.98 H17.7 A1.88 1.88 0 0 1 19.48 16.3 L19.96 17.9 H31.52 A1.6 1.6 0 0 1 33.08 19.86 L31.7 25.4 A2.34 2.34 0 0 1 29.4 27.2 H22.12 A2.34 2.34 0 0 1 19.86 25.5 L17.6 17.42 H16.1 A1.22 1.22 0 0 1 14.88 16.2 Z"/>
    <path class="s lt" d="M20.1 31 A2.1 2.1 0 1 0 24.3 31 A2.1 2.1 0 1 0 20.1 31 Z"/>
    <path class="s lt" d="M27.1 31 A2.1 2.1 0 1 0 31.3 31 A2.1 2.1 0 1 0 27.1 31 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4.4, 0], hold: 70, sfx: "rattle", delay: 150 },
  ],
};
