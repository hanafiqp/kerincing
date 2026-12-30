// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "olive", label: "Olive", group: "Fruits & vegetables", story: "Slips off the stick", color: "#8FA83A", accent: "#FF5263",
  body: "food", size: 0.1,
  glass: { front: ["olive"], back: ["stick", "pit"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stick">
    <path class="sh" d="M37.93 7.38 A1.9 1.9 45 0 1 40.62 10.07 L10.07 40.62 A1.9 1.9 45 0 1 7.38 37.93 Z" fill="#a57f58" transform="translate(0 1.6)"/>
    <path d="M37.93 7.38 A1.9 1.9 45 0 1 40.62 10.07 L10.07 40.62 A1.9 1.9 45 0 1 7.38 37.93 Z" fill="#D9A566"/>
    </g>
    <g data-part="olive">
    <path class="sh" d="M35.74 12.26 C41.39 17.92 39.27 26.55 32.91 32.91 C26.55 39.27 17.92 41.39 12.26 35.74 C6.61 30.08 8.73 21.45 15.09 15.09 C21.45 8.73 30.08 6.61 35.74 12.26 Z" fill="#6e8237" transform="translate(0 1.6)"/>
    <path d="M35.74 12.26 C41.39 17.92 39.27 26.55 32.91 32.91 C26.55 39.27 17.92 41.39 12.26 35.74 C6.61 30.08 8.73 21.45 15.09 15.09 C21.45 8.73 30.08 6.61 35.74 12.26 Z" fill="#8FA83A"/>
    </g>
    <g data-part="pit">
    <path class="sh" d="M24.6 19 A4.4 4.4 0 1 0 33.4 19 A4.4 4.4 0 1 0 24.6 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.6 19 A4.4 4.4 0 1 0 33.4 19 A4.4 4.4 0 1 0 24.6 19 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stick">
    <path class="gap" d="M37.93 7.38 A1.9 1.9 45 0 1 40.62 10.07 L10.07 40.62 A1.9 1.9 45 0 1 7.38 37.93 Z"/>
    <path d="M37.93 7.38 A1.9 1.9 45 0 1 40.62 10.07 L10.07 40.62 A1.9 1.9 45 0 1 7.38 37.93 Z"/>
    </g>
    <g data-part="olive">
    <path class="gap" d="M35.74 12.26 C41.39 17.92 39.27 26.55 32.91 32.91 C26.55 39.27 17.92 41.39 12.26 35.74 C6.61 30.08 8.73 21.45 15.09 15.09 C21.45 8.73 30.08 6.61 35.74 12.26 Z"/>
    <path d="M35.74 12.26 C41.39 17.92 39.27 26.55 32.91 32.91 C26.55 39.27 17.92 41.39 12.26 35.74 C6.61 30.08 8.73 21.45 15.09 15.09 C21.45 8.73 30.08 6.61 35.74 12.26 Z"/>
    </g>
    <g data-part="pit">
    <path class="gap" d="M24.6 19 A4.4 4.4 0 1 0 33.4 19 A4.4 4.4 0 1 0 24.6 19 Z"/>
    <path d="M24.6 19 A4.4 4.4 0 1 0 33.4 19 A4.4 4.4 0 1 0 24.6 19 Z"/>
    </g>`,
  line: `
    <g data-part="stick">
    <path class="s ac" d="M37.93 7.38 A1.9 1.9 45 0 1 40.62 10.07 L10.07 40.62 A1.9 1.9 45 0 1 7.38 37.93 Z"/>
    </g>
    <g data-part="olive">
    <path class="s" d="M35.74 12.26 C41.39 17.92 39.27 26.55 32.91 32.91 C26.55 39.27 17.92 41.39 12.26 35.74 C6.61 30.08 8.73 21.45 15.09 15.09 C21.45 8.73 30.08 6.61 35.74 12.26 Z"/>
    </g>
    <g data-part="pit">
    <path class="s ac" d="M24.6 19 A4.4 4.4 0 1 0 33.4 19 A4.4 4.4 0 1 0 24.6 19 Z"/>
    </g>`,
  pen: { 0: "M39.56 8.44 L8.44 39.56", 1: [7.4, 6.7] },
  parts: { stick: null, olive: null, pit: null },
  motion: [
    { verb: "spin", part: "olive", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "pop" },
    { verb: "pop", part: "pit", scale: 1.2, sfx: "none" },
  ],
};
