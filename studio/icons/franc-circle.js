// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "franc-circle", label: "Franc circle", group: "Currencies", story: "Button presses, franc rings up", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M28.64 16.99 Q28.64 15.57 27.22 15.57 L20 15.57 Q19.2 15.57 19.2 16.37 L19.2 30.6 Q19.2 32.02 20.62 32.02 L20.62 32.02 Q22.05 32.02 22.05 30.6 L22.05 19.22 Q22.05 18.42 22.85 18.42 L27.22 18.42 Q28.64 18.42 28.64 16.99 Z" fill="#e5dfff"/>
    <path d="M20.62 23.58 Q20.62 25 22.05 25 L25.53 25 Q26.96 25 26.96 23.58 L26.96 23.58 Q26.96 22.15 25.53 22.15 L22.05 22.15 Q20.62 22.15 20.62 23.58 Z" fill="#e5dfff"/>
    <path d="M16.99 27.97 Q16.99 29.39 18.42 29.39 L23.84 29.39 Q25.27 29.39 25.27 27.97 L25.27 27.97 Q25.27 26.54 23.84 26.54 L18.42 26.54 Q16.99 26.54 16.99 27.97 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.64 16.99 Q28.64 15.57 27.22 15.57 L20 15.57 Q19.2 15.57 19.2 16.37 L19.2 30.6 Q19.2 32.02 20.62 32.02 L20.62 32.02 Q22.05 32.02 22.05 30.6 L22.05 19.22 Q22.05 18.42 22.85 18.42 L27.22 18.42 Q28.64 18.42 28.64 16.99 Z"/>
    <path class="ko" d="M20.62 23.58 Q20.62 25 22.05 25 L25.53 25 Q26.96 25 26.96 23.58 L26.96 23.58 Q26.96 22.15 25.53 22.15 L22.05 22.15 Q20.62 22.15 20.62 23.58 Z"/>
    <path class="ko" d="M16.99 27.97 Q16.99 29.39 18.42 29.39 L23.84 29.39 Q25.27 29.39 25.27 27.97 L25.27 27.97 Q25.27 26.54 23.84 26.54 L18.42 26.54 Q16.99 26.54 16.99 27.97 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M28.64 16.99 L20.62 16.99 L20.62 32.02 M20.62 23.58 L26.96 23.58 M16.99 27.97 L25.27 27.97"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "beep", delay: 150 },
  ],
};
