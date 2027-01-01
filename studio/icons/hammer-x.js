// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hammer-x", label: "Hammer x", group: "Tool actions", story: "Hammer knocks, x shakes no", color: "#FF8A3D", accent: "#FF5263", accent2: "#B4C3D8",
  body: "metal", size: 0.7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="nail" d="M6 25 H17 V30 H14.2 V39 H8.8 V30 H6 Z" fill="#8798B0"/>
    <path class="sh" d="M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z" fill="#C9944A" transform="translate(0 1.2)"/>
    <path d="M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z" fill="#F2C27A"/>
    <rect class="dt" x="8" y="39.4" width="15" height="1.4" rx=".7" fill="#C9944A"/>
    <g data-part="hammer">
    <path class="sh" d="M18 13 H40.2 A3.8 3.8 0 0 1 44 16.8 A3.8 3.8 0 0 1 40.2 20.6 H18 A3 3 0 0 1 15 17.6 V16 A3 3 0 0 1 18 13 Z" fill="#D9661C" transform="translate(0 1.2)"/>
    <path d="M18 13 H40.2 A3.8 3.8 0 0 1 44 16.8 A3.8 3.8 0 0 1 40.2 20.6 H18 A3 3 0 0 1 15 17.6 V16 A3 3 0 0 1 18 13 Z" fill="#FF8A3D"/>
    <rect class="hl" x="24" y="14.6" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="37" y="13" width="2.4" height="7.6" fill="#D9661C"/>
    <path class="sh" d="M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z" fill="#8798B0" transform="translate(0 1)"/>
    <path d="M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z" fill="#B4C3D8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="nail" d="M6 25 H17 V30 H14.2 V39 H8.8 V30 H6 Z"/>
    <path class="gap" d="M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z"/>
    <path d="M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z"/>
    <g data-part="hammer">
    <path d="M18 13 H40.2 A3.8 3.8 0 0 1 44 16.8 A3.8 3.8 0 0 1 40.2 20.6 H18 A3 3 0 0 1 15 17.6 V16 A3 3 0 0 1 18 13 Z"/>
    <rect class="ko dt" x="36.5" y="13" width="2" height="7.6"/>
    <path class="gap" d="M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z"/>
    <path d="M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="nail" class="s lt" d="M6 25 H17 V30 H14.2 V39 H8.8 V30 H6 Z"/>
    <path class="s" d="M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z"/>
    <g data-part="hammer">
    <path class="s" d="M18 13 H40.2 A3.8 3.8 0 0 1 44 16.8 A3.8 3.8 0 0 1 40.2 20.6 H18 A3 3 0 0 1 15 17.6 V16 A3 3 0 0 1 18 13 Z"/>
    <path class="s a2" d="M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M11.5 27.5 L11.5 37.8 M7.19 27.5 L15.81 27.5", 1: "M5.3 39.75 L26.7 39.75", 2: "M42.7 16.8 L16.3 16.8", 3: [36.2, 6.2], 4: [46.4, 6.2] },
  parts: { base: null, nail: "base", hammer: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 9, cycles: 1, tone: "none", sfx: "knock", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
