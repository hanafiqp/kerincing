// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "studio-mic", label: "Studio mic", group: "Music", story: "On the air", color: "#FF5263", accent: "#7C8DB5",
  body: "metal", size: 0.6,
  glass: { front: ["mic"], back: ["arm", "foot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arm">
    <path class="sh" d="M22.6 33 Q21.6 33 21.6 34 L21.6 42 Q21.6 43 22.6 43 L25.4 43 Q26.4 43 26.4 42 L26.4 34 Q26.4 33 25.4 33 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.6 33 Q21.6 33 21.6 34 L21.6 42 Q21.6 43 22.6 43 L25.4 43 Q26.4 43 26.4 42 L26.4 34 Q26.4 33 25.4 33 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="mic">
    <path class="sh" d="M22.6 3.6 H25.4 A9 9 0 0 1 34.4 12.6 V24.6 A9 9 0 0 1 25.4 33.6 H22.6 A9 9 0 0 1 13.6 24.6 V12.6 A9 9 0 0 1 22.6 3.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.6 3.6 H25.4 A9 9 0 0 1 34.4 12.6 V24.6 A9 9 0 0 1 25.4 33.6 H22.6 A9 9 0 0 1 13.6 24.6 V12.6 A9 9 0 0 1 22.6 3.6 Z" fill="#FF5263"/>
    <path d="M18 13 L30 13 M18 19.4 L30 19.4 M18 25.8 L30 25.8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arm">
    <path class="gap" d="M22.6 33 Q21.6 33 21.6 34 L21.6 42 Q21.6 43 22.6 43 L25.4 43 Q26.4 43 26.4 42 L26.4 34 Q26.4 33 25.4 33 Z"/>
    <path d="M22.6 33 Q21.6 33 21.6 34 L21.6 42 Q21.6 43 22.6 43 L25.4 43 Q26.4 43 26.4 42 L26.4 34 Q26.4 33 25.4 33 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    <path d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    </g>
    <g data-part="mic">
    <path class="gap" d="M22.6 3.6 H25.4 A9 9 0 0 1 34.4 12.6 V24.6 A9 9 0 0 1 25.4 33.6 H22.6 A9 9 0 0 1 13.6 24.6 V12.6 A9 9 0 0 1 22.6 3.6 Z"/>
    <path d="M22.6 3.6 H25.4 A9 9 0 0 1 34.4 12.6 V24.6 A9 9 0 0 1 25.4 33.6 H22.6 A9 9 0 0 1 13.6 24.6 V12.6 A9 9 0 0 1 22.6 3.6 Z"/>
    <path class="ko" d="M18 13.11 Q18 14.51 19.4 14.51 L28.6 14.51 Q30 14.51 30 13.11 L30 12.89 Q30 11.49 28.6 11.49 L19.4 11.49 Q18 11.49 18 12.89 Z"/>
    <path class="ko" d="M18 19.51 Q18 20.91 19.4 20.91 L28.6 20.91 Q30 20.91 30 19.51 L30 19.29 Q30 17.89 28.6 17.89 L19.4 17.89 Q18 17.89 18 19.29 Z"/>
    <path class="ko" d="M18 25.91 Q18 27.31 19.4 27.31 L28.6 27.31 Q30 27.31 30 25.91 L30 25.69 Q30 24.29 28.6 24.29 L19.4 24.29 Q18 24.29 18 25.69 Z"/>
    </g>`,
  line: `
    <g data-part="arm">
    <path class="s ac" d="M22.6 33 Q21.6 33 21.6 34 L21.6 42 Q21.6 43 22.6 43 L25.4 43 Q26.4 43 26.4 42 L26.4 34 Q26.4 33 25.4 33 Z"/>
    </g>
    <g data-part="foot">
    <path class="s ac" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    </g>
    <g data-part="mic">
    <path class="s" d="M22.6 3.6 H25.4 A9 9 0 0 1 34.4 12.6 V24.6 A9 9 0 0 1 25.4 33.6 H22.6 A9 9 0 0 1 13.6 24.6 V12.6 A9 9 0 0 1 22.6 3.6 Z"/>
    <path d="M18 13 L30 13 M18 19.4 L30 19.4 M18 25.8 L30 25.8"/>
    </g>`,
  pen: { 0: "M24 33 L24 43", 1: "M13.2 43 L34.8 43", 2: [10.4, 6.3] },
  parts: { arm: null, foot: null, mic: null },
  motion: [
    { verb: "press", part: "mic", depth: 2, sfx: "beep" },
  ],
};
