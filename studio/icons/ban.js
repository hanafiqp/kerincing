// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ban", label: "Ban", group: "Alerts & status", story: "Sign stamps down: not allowed", color: "#FF5263",
  body: "metal", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#c14256"/>
    <path d="M4.6 23.2 A19.4 19.4 0 1 0 43.4 23.2 A19.4 19.4 0 1 0 4.6 23.2 Z" fill="#FF5263"/>
    <path d="M12.74 17.12 L30.88 35.26 A13.2 13.2 0 0 1 12.74 17.12 Z" fill="#ffd9dd"/>
    <path d="M17.12 12.74 L35.26 30.88 A13.2 13.2 0 0 0 17.12 12.74 Z" fill="#ffd9dd"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path class="ko" d="M12.74 17.12 L30.88 35.26 A13.2 13.2 0 0 1 12.74 17.12 Z"/>
    <path class="ko" d="M17.12 12.74 L35.26 30.88 A13.2 13.2 0 0 0 17.12 12.74 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <path class="s lt" d="M12.74 17.12 L30.88 35.26 A13.2 13.2 0 0 1 12.74 17.12 Z"/>
    <path class="s lt" d="M17.12 12.74 L35.26 30.88 A13.2 13.2 0 0 0 17.12 12.74 Z"/>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "press", part: "sign", depth: 2.4 },
  ],
};
