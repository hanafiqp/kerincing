// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "franc-square", label: "Franc square", group: "Currencies", story: "Button swells, franc rings up", color: "#8B6CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M28.64 16.99 Q28.64 15.57 27.22 15.57 L20 15.57 Q19.2 15.57 19.2 16.37 L19.2 30.6 Q19.2 32.02 20.62 32.02 L20.62 32.02 Q22.05 32.02 22.05 30.6 L22.05 19.22 Q22.05 18.42 22.85 18.42 L27.22 18.42 Q28.64 18.42 28.64 16.99 Z" fill="#e5dfff"/>
    <path d="M20.62 23.58 Q20.62 25 22.05 25 L25.53 25 Q26.96 25 26.96 23.58 L26.96 23.58 Q26.96 22.15 25.53 22.15 L22.05 22.15 Q20.62 22.15 20.62 23.58 Z" fill="#e5dfff"/>
    <path d="M16.99 27.97 Q16.99 29.39 18.42 29.39 L23.84 29.39 Q25.27 29.39 25.27 27.97 L25.27 27.97 Q25.27 26.54 23.84 26.54 L18.42 26.54 Q16.99 26.54 16.99 27.97 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.64 16.99 Q28.64 15.57 27.22 15.57 L20 15.57 Q19.2 15.57 19.2 16.37 L19.2 30.6 Q19.2 32.02 20.62 32.02 L20.62 32.02 Q22.05 32.02 22.05 30.6 L22.05 19.22 Q22.05 18.42 22.85 18.42 L27.22 18.42 Q28.64 18.42 28.64 16.99 Z"/>
    <path class="ko" d="M20.62 23.58 Q20.62 25 22.05 25 L25.53 25 Q26.96 25 26.96 23.58 L26.96 23.58 Q26.96 22.15 25.53 22.15 L22.05 22.15 Q20.62 22.15 20.62 23.58 Z"/>
    <path class="ko" d="M16.99 27.97 Q16.99 29.39 18.42 29.39 L23.84 29.39 Q25.27 29.39 25.27 27.97 L25.27 27.97 Q25.27 26.54 23.84 26.54 L18.42 26.54 Q16.99 26.54 16.99 27.97 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M28.64 16.99 L20.62 16.99 L20.62 32.02 M20.62 23.58 L26.96 23.58 M16.99 27.97 L25.27 27.97"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "beep", delay: 150 },
  ],
};
