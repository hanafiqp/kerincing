// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "space-station", label: "Space station", group: "Space", story: "Solar wings drift", color: "#7C8DB5", accent: "#3F7BFF",
  body: "metal", size: 4,
  glass: { front: ["hub"], back: ["wings"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wings">
    <path class="sh" d="M5.4 6 H10.6 A2.4 2.4 0 0 1 13 8.4 V39.6 A2.4 2.4 0 0 1 10.6 42 H5.4 A2.4 2.4 0 0 1 3 39.6 V8.4 A2.4 2.4 0 0 1 5.4 6 Z" fill="#3360c9" transform="translate(0 1.6)"/>
    <path d="M5.4 6 H10.6 A2.4 2.4 0 0 1 13 8.4 V39.6 A2.4 2.4 0 0 1 10.6 42 H5.4 A2.4 2.4 0 0 1 3 39.6 V8.4 A2.4 2.4 0 0 1 5.4 6 Z" fill="#3F7BFF"/>
    <path class="sh" d="M37.4 6 H42.6 A2.4 2.4 0 0 1 45 8.4 V39.6 A2.4 2.4 0 0 1 42.6 42 H37.4 A2.4 2.4 0 0 1 35 39.6 V8.4 A2.4 2.4 0 0 1 37.4 6 Z" fill="#3360c9" transform="translate(0 1.6)"/>
    <path d="M37.4 6 H42.6 A2.4 2.4 0 0 1 45 8.4 V39.6 A2.4 2.4 0 0 1 42.6 42 H37.4 A2.4 2.4 0 0 1 35 39.6 V8.4 A2.4 2.4 0 0 1 37.4 6 Z" fill="#3F7BFF"/>
    <path d="M4 18 L12 18 M4 30 L12 30 M36 18 L44 18 M36 30 L44 30" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="hub">
    <path class="sh" d="M12.4 20.4 H35.6 A2.4 2.4 0 0 1 38 22.8 V25.2 A2.4 2.4 0 0 1 35.6 27.6 H12.4 A2.4 2.4 0 0 1 10 25.2 V22.8 A2.4 2.4 0 0 1 12.4 20.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12.4 20.4 H35.6 A2.4 2.4 0 0 1 38 22.8 V25.2 A2.4 2.4 0 0 1 35.6 27.6 H12.4 A2.4 2.4 0 0 1 10 25.2 V22.8 A2.4 2.4 0 0 1 12.4 20.4 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.2 13 H25.8 A4.6 4.6 0 0 1 30.4 17.6 V30.4 A4.6 4.6 0 0 1 25.8 35 H22.2 A4.6 4.6 0 0 1 17.6 30.4 V17.6 A4.6 4.6 0 0 1 22.2 13 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.2 13 H25.8 A4.6 4.6 0 0 1 30.4 17.6 V30.4 A4.6 4.6 0 0 1 25.8 35 H22.2 A4.6 4.6 0 0 1 17.6 30.4 V17.6 A4.6 4.6 0 0 1 22.2 13 Z" fill="#7C8DB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wings">
    <path class="gap" d="M5.4 6 H10.6 A2.4 2.4 0 0 1 13 8.4 V39.6 A2.4 2.4 0 0 1 10.6 42 H5.4 A2.4 2.4 0 0 1 3 39.6 V8.4 A2.4 2.4 0 0 1 5.4 6 Z"/>
    <path d="M5.4 6 H10.6 A2.4 2.4 0 0 1 13 8.4 V39.6 A2.4 2.4 0 0 1 10.6 42 H5.4 A2.4 2.4 0 0 1 3 39.6 V8.4 A2.4 2.4 0 0 1 5.4 6 Z"/>
    <path class="gap" d="M37.4 6 H42.6 A2.4 2.4 0 0 1 45 8.4 V39.6 A2.4 2.4 0 0 1 42.6 42 H37.4 A2.4 2.4 0 0 1 35 39.6 V8.4 A2.4 2.4 0 0 1 37.4 6 Z"/>
    <path d="M37.4 6 H42.6 A2.4 2.4 0 0 1 45 8.4 V39.6 A2.4 2.4 0 0 1 42.6 42 H37.4 A2.4 2.4 0 0 1 35 39.6 V8.4 A2.4 2.4 0 0 1 37.4 6 Z"/>
    <path class="ko" d="M4 18.1 Q4 19.4 5.3 19.4 L10.7 19.4 Q12 19.4 12 18.1 L12 17.9 Q12 16.6 10.7 16.6 L5.3 16.6 Q4 16.6 4 17.9 Z"/>
    <path class="ko" d="M4 30.1 Q4 31.4 5.3 31.4 L10.7 31.4 Q12 31.4 12 30.1 L12 29.9 Q12 28.6 10.7 28.6 L5.3 28.6 Q4 28.6 4 29.9 Z"/>
    <path class="ko" d="M36 18.1 Q36 19.4 37.3 19.4 L42.7 19.4 Q44 19.4 44 18.1 L44 17.9 Q44 16.6 42.7 16.6 L37.3 16.6 Q36 16.6 36 17.9 Z"/>
    <path class="ko" d="M36 30.1 Q36 31.4 37.3 31.4 L42.7 31.4 Q44 31.4 44 30.1 L44 29.9 Q44 28.6 42.7 28.6 L37.3 28.6 Q36 28.6 36 29.9 Z"/>
    </g>
    <g data-part="hub">
    <path class="gap" d="M12.4 20.4 H35.6 A2.4 2.4 0 0 1 38 22.8 V25.2 A2.4 2.4 0 0 1 35.6 27.6 H12.4 A2.4 2.4 0 0 1 10 25.2 V22.8 A2.4 2.4 0 0 1 12.4 20.4 Z"/>
    <path d="M12.4 20.4 H35.6 A2.4 2.4 0 0 1 38 22.8 V25.2 A2.4 2.4 0 0 1 35.6 27.6 H12.4 A2.4 2.4 0 0 1 10 25.2 V22.8 A2.4 2.4 0 0 1 12.4 20.4 Z"/>
    <path class="gap" d="M22.2 13 H25.8 A4.6 4.6 0 0 1 30.4 17.6 V30.4 A4.6 4.6 0 0 1 25.8 35 H22.2 A4.6 4.6 0 0 1 17.6 30.4 V17.6 A4.6 4.6 0 0 1 22.2 13 Z"/>
    <path d="M22.2 13 H25.8 A4.6 4.6 0 0 1 30.4 17.6 V30.4 A4.6 4.6 0 0 1 25.8 35 H22.2 A4.6 4.6 0 0 1 17.6 30.4 V17.6 A4.6 4.6 0 0 1 22.2 13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wings">
    <path class="s ac" d="M5.4 6 H10.6 A2.4 2.4 0 0 1 13 8.4 V39.6 A2.4 2.4 0 0 1 10.6 42 H5.4 A2.4 2.4 0 0 1 3 39.6 V8.4 A2.4 2.4 0 0 1 5.4 6 Z"/>
    <path class="s ac" d="M37.4 6 H42.6 A2.4 2.4 0 0 1 45 8.4 V39.6 A2.4 2.4 0 0 1 42.6 42 H37.4 A2.4 2.4 0 0 1 35 39.6 V8.4 A2.4 2.4 0 0 1 37.4 6 Z"/>
    <path d="M4 18 L12 18 M4 30 L12 30 M36 18 L44 18 M36 30 L44 30"/>
    </g>
    <g data-part="hub">
    <path class="s" d="M12.4 20.4 H35.6 A2.4 2.4 0 0 1 38 22.8 V25.2 A2.4 2.4 0 0 1 35.6 27.6 H12.4 A2.4 2.4 0 0 1 10 25.2 V22.8 A2.4 2.4 0 0 1 12.4 20.4 Z"/>
    <path class="s" d="M22.2 13 H25.8 A4.6 4.6 0 0 1 30.4 17.6 V30.4 A4.6 4.6 0 0 1 25.8 35 H22.2 A4.6 4.6 0 0 1 17.6 30.4 V17.6 A4.6 4.6 0 0 1 22.2 13 Z"/>
    </g>
    </g>`,
  pen: { 0: [7.4, 6.4], 1: [7.4, 6.4], 3: "M11.3 24 L36.7 24" },
  parts: { all: null, wings: "all", hub: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "boot" },
  ],
};
