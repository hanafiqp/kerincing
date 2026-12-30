// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server-stack", label: "Server stack", group: "Cloud & servers", story: "Three units blink in turn", color: "#3F8CFF",
  body: "metal", size: 1.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="unit1">
    <path class="sh" d="M8 4 H40 A4 4 0 0 1 44 8 V11.6 A4 4 0 0 1 40 15.6 H8 A4 4 0 0 1 4 11.6 V8 A4 4 0 0 1 8 4 Z" fill="#336dc9" transform="translate(0 1.4)"/>
    <path d="M8 4 H40 A4 4 0 0 1 44 8 V11.6 A4 4 0 0 1 40 15.6 H8 A4 4 0 0 1 4 11.6 V8 A4 4 0 0 1 8 4 Z" fill="#3F8CFF"/>
    <path d="M20 11 A1.2 1.2 0 0 1 20 8.6 L30 8.6 A1.2 1.2 0 0 1 30 11 Z" fill="#d5e6ff" opacity=".7"/>
    <circle data-part="led1" cx="11.6" cy="9.8" r="2.6" fill="#B8FFD9"/>
    </g>
    <g data-part="unit2">
    <path class="sh" d="M8 18.2 H40 A4 4 0 0 1 44 22.2 V25.8 A4 4 0 0 1 40 29.8 H8 A4 4 0 0 1 4 25.8 V22.2 A4 4 0 0 1 8 18.2 Z" fill="#336dc9" transform="translate(0 1.4)"/>
    <path d="M8 18.2 H40 A4 4 0 0 1 44 22.2 V25.8 A4 4 0 0 1 40 29.8 H8 A4 4 0 0 1 4 25.8 V22.2 A4 4 0 0 1 8 18.2 Z" fill="#3F8CFF"/>
    <path d="M20 25.2 A1.2 1.2 0 0 1 20 22.8 L30 22.8 A1.2 1.2 0 0 1 30 25.2 Z" fill="#d5e6ff" opacity=".7"/>
    <circle data-part="led2" cx="11.6" cy="24" r="2.6" fill="#B8FFD9"/>
    </g>
    <g data-part="unit3">
    <path class="sh" d="M8 32.4 H40 A4 4 0 0 1 44 36.4 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V36.4 A4 4 0 0 1 8 32.4 Z" fill="#336dc9" transform="translate(0 1.4)"/>
    <path d="M8 32.4 H40 A4 4 0 0 1 44 36.4 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V36.4 A4 4 0 0 1 8 32.4 Z" fill="#3F8CFF"/>
    <path d="M20 39.4 A1.2 1.2 0 0 1 20 37 L30 37 A1.2 1.2 0 0 1 30 39.4 Z" fill="#d5e6ff" opacity=".7"/>
    <circle data-part="led3" cx="11.6" cy="38.2" r="2.6" fill="#B8FFD9"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="unit1">
    <path d="M8 4 H40 A4 4 0 0 1 44 8 V11.6 A4 4 0 0 1 40 15.6 H8 A4 4 0 0 1 4 11.6 V8 A4 4 0 0 1 8 4 Z"/>
    <path class="ko" d="M20 11.2 A1.4 1.4 0 0 1 20 8.4 L30 8.4 A1.4 1.4 0 0 1 30 11.2 Z"/>
    <circle data-part="led1" class="ko" cx="11.6" cy="9.8" r="2.7"/>
    </g>
    <g data-part="unit2">
    <path d="M8 18.2 H40 A4 4 0 0 1 44 22.2 V25.8 A4 4 0 0 1 40 29.8 H8 A4 4 0 0 1 4 25.8 V22.2 A4 4 0 0 1 8 18.2 Z"/>
    <path class="ko" d="M20 25.4 A1.4 1.4 0 0 1 20 22.6 L30 22.6 A1.4 1.4 0 0 1 30 25.4 Z"/>
    <circle data-part="led2" class="ko" cx="11.6" cy="24" r="2.7"/>
    </g>
    <g data-part="unit3">
    <path d="M8 32.4 H40 A4 4 0 0 1 44 36.4 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V36.4 A4 4 0 0 1 8 32.4 Z"/>
    <path class="ko" d="M20 39.6 A1.4 1.4 0 0 1 20 36.8 L30 36.8 A1.4 1.4 0 0 1 30 39.6 Z"/>
    <circle data-part="led3" class="ko" cx="11.6" cy="38.2" r="2.7"/>
    </g>`,
  line: `
    <g data-part="unit1">
    <path class="s" d="M8 4 H40 A4 4 0 0 1 44 8 V11.6 A4 4 0 0 1 40 15.6 H8 A4 4 0 0 1 4 11.6 V8 A4 4 0 0 1 8 4 Z"/>
    <path d="M20 9.8 H30"/>
    <circle data-part="led1" class="s lt" cx="11.6" cy="9.8" r="2.5"/>
    </g>
    <g data-part="unit2">
    <path class="s" d="M8 18.2 H40 A4 4 0 0 1 44 22.2 V25.8 A4 4 0 0 1 40 29.8 H8 A4 4 0 0 1 4 25.8 V22.2 A4 4 0 0 1 8 18.2 Z"/>
    <path d="M20 24 H30"/>
    <circle data-part="led2" class="s lt" cx="11.6" cy="24" r="2.5"/>
    </g>
    <g data-part="unit3">
    <path class="s" d="M8 32.4 H40 A4 4 0 0 1 44 36.4 V40 A4 4 0 0 1 40 44 H8 A4 4 0 0 1 4 40 V36.4 A4 4 0 0 1 8 32.4 Z"/>
    <path d="M20 38.2 H30"/>
    <circle data-part="led3" class="s lt" cx="11.6" cy="38.2" r="2.5"/>
    </g>`,
  pen: { 0: [23.6, 6.8], 6: [50, 6.8] },
  parts: { unit1: null, led1: "unit1", unit2: null, led2: "unit2", unit3: null, led3: "unit3" },
  motion: [
    { verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "beep" },
    { verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none" },
    { verb: "pop", part: "led3", scale: 1.45, delay: 260, sfx: "none" },
  ],
};
