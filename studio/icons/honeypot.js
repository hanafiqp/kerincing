// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "honeypot", label: "Honeypot", group: "API & keys", story: "A sweet trap for bugs", color: "#FFBE2E", accent: "#26315C",
  body: "ui", size: 0.5,
  glass: { front: ["pot"], back: [], top: ["bug"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pot">
    <path class="sh" d="M10 15 H38 C43 21 43.6 36 37.6 44.4 H10.4 C4.4 36 5 21 10 15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10 15 H38 C43 21 43.6 36 37.6 44.4 H10.4 C4.4 36 5 21 10 15 Z" fill="#FFBE2E"/>
    <path class="sh" d="M11.6 8 H36.4 A3.6 3.6 0 0 1 40 11.6 V12.4 A3.6 3.6 0 0 1 36.4 16 H11.6 A3.6 3.6 0 0 1 8 12.4 V11.6 A3.6 3.6 0 0 1 11.6 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11.6 8 H36.4 A3.6 3.6 0 0 1 40 11.6 V12.4 A3.6 3.6 0 0 1 36.4 16 H11.6 A3.6 3.6 0 0 1 8 12.4 V11.6 A3.6 3.6 0 0 1 11.6 8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bug">
    <path class="sh" d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z" fill="#26315C"/>
    <path class="sh" d="M20.6 23.4 A3.4 3.4 0 1 0 27.4 23.4 A3.4 3.4 0 1 0 20.6 23.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M20.6 23.4 A3.4 3.4 0 1 0 27.4 23.4 A3.4 3.4 0 1 0 20.6 23.4 Z" fill="#26315C"/>
    <path class="sh" d="M14.43 28.28 A1.4 1.4 0 0 1 15.57 25.72 L33.57 33.72 A1.4 1.4 0 0 1 32.43 36.28 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M14.43 28.28 A1.4 1.4 0 0 1 15.57 25.72 L33.57 33.72 A1.4 1.4 0 0 1 32.43 36.28 Z" fill="#26315C"/>
    <path class="sh" d="M32.43 25.72 A1.4 1.4 0 0 1 33.57 28.28 L15.57 36.28 A1.4 1.4 0 0 1 14.43 33.72 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M32.43 25.72 A1.4 1.4 0 0 1 33.57 28.28 L15.57 36.28 A1.4 1.4 0 0 1 14.43 33.72 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pot">
    <path class="gap" d="M10 15 H38 C43 21 43.6 36 37.6 44.4 H10.4 C4.4 36 5 21 10 15 Z"/>
    <path d="M10 15 H38 C43 21 43.6 36 37.6 44.4 H10.4 C4.4 36 5 21 10 15 Z"/>
    <path class="gap" d="M11.6 8 H36.4 A3.6 3.6 0 0 1 40 11.6 V12.4 A3.6 3.6 0 0 1 36.4 16 H11.6 A3.6 3.6 0 0 1 8 12.4 V11.6 A3.6 3.6 0 0 1 11.6 8 Z"/>
    <path d="M11.6 8 H36.4 A3.6 3.6 0 0 1 40 11.6 V12.4 A3.6 3.6 0 0 1 36.4 16 H11.6 A3.6 3.6 0 0 1 8 12.4 V11.6 A3.6 3.6 0 0 1 11.6 8 Z"/>
    </g>
    <g data-part="bug">
    <path class="gap" d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z"/>
    <path d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z"/>
    <path class="gap" d="M20.6 23.4 A3.4 3.4 0 1 0 27.4 23.4 A3.4 3.4 0 1 0 20.6 23.4 Z"/>
    <path d="M20.6 23.4 A3.4 3.4 0 1 0 27.4 23.4 A3.4 3.4 0 1 0 20.6 23.4 Z"/>
    <path class="gap" d="M14.43 28.28 A1.4 1.4 0 0 1 15.57 25.72 L33.57 33.72 A1.4 1.4 0 0 1 32.43 36.28 Z"/>
    <path d="M14.43 28.28 A1.4 1.4 0 0 1 15.57 25.72 L33.57 33.72 A1.4 1.4 0 0 1 32.43 36.28 Z"/>
    <path class="gap" d="M32.43 25.72 A1.4 1.4 0 0 1 33.57 28.28 L15.57 36.28 A1.4 1.4 0 0 1 14.43 33.72 Z"/>
    <path d="M32.43 25.72 A1.4 1.4 0 0 1 33.57 28.28 L15.57 36.28 A1.4 1.4 0 0 1 14.43 33.72 Z"/>
    </g>`,
  line: `
    <g data-part="pot">
    <path class="s" d="M10 15 H38 C43 21 43.6 36 37.6 44.4 H10.4 C4.4 36 5 21 10 15 Z"/>
    <path class="s" d="M11.6 8 H36.4 A3.6 3.6 0 0 1 40 11.6 V12.4 A3.6 3.6 0 0 1 36.4 16 H11.6 A3.6 3.6 0 0 1 8 12.4 V11.6 A3.6 3.6 0 0 1 11.6 8 Z"/>
    </g>
    <g data-part="bug">
    <path class="s ac" d="M17.6 31 A6.4 6.4 0 1 0 30.4 31 A6.4 6.4 0 1 0 17.6 31 Z"/>
    <path class="s ac" d="M20.6 23.4 A3.4 3.4 0 1 0 27.4 23.4 A3.4 3.4 0 1 0 20.6 23.4 Z"/>
    <path class="s ac" d="M14.43 28.28 A1.4 1.4 0 0 1 15.57 25.72 L33.57 33.72 A1.4 1.4 0 0 1 32.43 36.28 Z"/>
    <path class="s ac" d="M32.43 25.72 A1.4 1.4 0 0 1 33.57 28.28 L15.57 36.28 A1.4 1.4 0 0 1 14.43 33.72 Z"/>
    </g>`,
  pen: { 0: [36.2, 7.4], 4: "M15 27 L33 35", 5: "M33 27 L15 35" },
  parts: { pot: null, bug: null },
  motion: [
    { verb: "ring", part: "bug", pivot: [24, 31], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "squish" },
  ],
};
