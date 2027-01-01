// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "alpaca", label: "Alpaca", group: "More animals", story: "Just back from the hairdresser", color: "#FFE3B0", accent: "#D9A066",
  body: "creature", size: 1,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M14 11 C9 9 8 5 9 2.6 C14 3 17 6 18 9 Z" fill="#a57c58" transform="translate(0 1.6)"/>
    <path d="M14 11 C9 9 8 5 9 2.6 C14 3 17 6 18 9 Z" fill="#D9A066"/>
    <path class="sh" d="M34 11 C39 9 40 5 39 2.6 C34 3 31 6 30 9 Z" fill="#a57c58" transform="translate(0 1.6)"/>
    <path d="M34 11 C39 9 40 5 39 2.6 C34 3 31 6 30 9 Z" fill="#D9A066"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 4 C33 4 37 9 36 15 C39 19 38 24 34 25 C35 34 31 42 24 42 C17 42 13 34 14 25 C10 24 9 19 12 15 C11 9 15 4 24 4 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M24 4 C33 4 37 9 36 15 C39 19 38 24 34 25 C35 34 31 42 24 42 C17 42 13 34 14 25 C10 24 9 19 12 15 C11 9 15 4 24 4 Z" fill="#FFE3B0"/>
    <path d="M17 14 L20 17 L24 14 L28 17 L31 14" fill="none" stroke="#A9683A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19" cy="25" r="2" fill="#A9683A"/>
    <circle cx="29" cy="25" r="2" fill="#A9683A"/>
    <circle cx="24" cy="32.6" r="2.2" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M14 11 C9 9 8 5 9 2.6 C14 3 17 6 18 9 Z"/>
    <path d="M14 11 C9 9 8 5 9 2.6 C14 3 17 6 18 9 Z"/>
    <path class="gap" d="M34 11 C39 9 40 5 39 2.6 C34 3 31 6 30 9 Z"/>
    <path d="M34 11 C39 9 40 5 39 2.6 C34 3 31 6 30 9 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 4 C33 4 37 9 36 15 C39 19 38 24 34 25 C35 34 31 42 24 42 C17 42 13 34 14 25 C10 24 9 19 12 15 C11 9 15 4 24 4 Z"/>
    <path d="M24 4 C33 4 37 9 36 15 C39 19 38 24 34 25 C35 34 31 42 24 42 C17 42 13 34 14 25 C10 24 9 19 12 15 C11 9 15 4 24 4 Z"/>
    <path class="ko" d="M16.93 14.07 Q16.01 14.99 16.93 15.91 L19.3 18.29 Q19.87 18.85 20.51 18.37 L23.36 16.23 Q24 15.76 24.64 16.23 L27.49 18.37 Q28.13 18.85 28.7 18.29 L31.07 15.91 Q31.99 14.99 31.07 14.07 L30.93 13.93 Q30.01 13.01 29.09 13.93 L28.43 14.58 Q27.87 15.15 27.23 14.67 L24.64 12.72 Q24 12.24 23.36 12.72 L20.77 14.67 Q20.13 15.15 19.57 14.58 L18.91 13.93 Q17.99 13.01 17.07 13.93 Z"/>
    <circle class="ko" cx="19" cy="25" r="2"/>
    <circle class="ko" cx="29" cy="25" r="2"/>
    <circle class="ko" cx="24" cy="32.6" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M14 11 C9 9 8 5 9 2.6 C14 3 17 6 18 9 Z"/>
    <path class="s ac" d="M34 11 C39 9 40 5 39 2.6 C34 3 31 6 30 9 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 4 C33 4 37 9 36 15 C39 19 38 24 34 25 C35 34 31 42 24 42 C17 42 13 34 14 25 C10 24 9 19 12 15 C11 9 15 4 24 4 Z"/>
    <path d="M17 14 L20 17 L24 14 L28 17 L31 14"/>
    <circle class="dot" cx="19" cy="25" r="1.7"/>
    <circle class="dot" cx="29" cy="25" r="1.7"/>
    <circle class="dot" cx="24" cy="32.6" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: "M15.86 9.44 L13.29 7.15 Q12.13 6.12 11.56 4.67 L10.99 3.22", 1: "M32.14 9.44 L34.71 7.15 Q35.87 6.12 36.44 4.67 L37.01 3.22", 2: [38, 7.3] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 8, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
