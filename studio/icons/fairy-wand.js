// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fairy-wand", label: "Fairy wand", group: "Tales & fantasy", story: "Sparkles fall", color: "#8B5CF6", accent: "#C98A3A",
  body: "wood", size: 0.1,
  glass: { front: ["dust"], back: ["stick", "star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M24.04 25.55 A2.5 2.5 0 0 1 27.96 22.45 L42.96 41.45 A2.5 2.5 0 0 1 39.04 44.55 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M24.04 25.55 A2.5 2.5 0 0 1 27.96 22.45 L42.96 41.45 A2.5 2.5 0 0 1 39.04 44.55 Z" fill="#C98A3A"/>
    </g>
    <g data-part="star">
    <path class="sh" d="M18.6 1.6 L23.01 10.53 L32.87 11.96 L25.73 18.92 L27.42 28.74 L18.6 24.1 L9.78 28.74 L11.47 18.92 L4.33 11.96 L14.19 10.53 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.6 1.6 L23.01 10.53 L32.87 11.96 L25.73 18.92 L27.42 28.74 L18.6 24.1 L9.78 28.74 L11.47 18.92 L4.33 11.96 L14.19 10.53 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="dust">
    <path class="sh" d="M5.2 34 A2.8 2.8 0 1 0 10.8 34 A2.8 2.8 0 1 0 5.2 34 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5.2 34 A2.8 2.8 0 1 0 10.8 34 A2.8 2.8 0 1 0 5.2 34 Z" fill="#8B5CF6"/>
    <path class="sh" d="M14.2 40 A2.8 2.8 0 1 0 19.8 40 A2.8 2.8 0 1 0 14.2 40 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M14.2 40 A2.8 2.8 0 1 0 19.8 40 A2.8 2.8 0 1 0 14.2 40 Z" fill="#8B5CF6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M24.04 25.55 A2.5 2.5 0 0 1 27.96 22.45 L42.96 41.45 A2.5 2.5 0 0 1 39.04 44.55 Z"/>
    <path d="M24.04 25.55 A2.5 2.5 0 0 1 27.96 22.45 L42.96 41.45 A2.5 2.5 0 0 1 39.04 44.55 Z"/>
    </g>
    <g data-part="star">
    <path class="gap" d="M18.6 1.6 L23.01 10.53 L32.87 11.96 L25.73 18.92 L27.42 28.74 L18.6 24.1 L9.78 28.74 L11.47 18.92 L4.33 11.96 L14.19 10.53 Z"/>
    <path d="M18.6 1.6 L23.01 10.53 L32.87 11.96 L25.73 18.92 L27.42 28.74 L18.6 24.1 L9.78 28.74 L11.47 18.92 L4.33 11.96 L14.19 10.53 Z"/>
    </g>
    <g data-part="dust">
    <path class="gap" d="M5.2 34 A2.8 2.8 0 1 0 10.8 34 A2.8 2.8 0 1 0 5.2 34 Z"/>
    <path d="M5.2 34 A2.8 2.8 0 1 0 10.8 34 A2.8 2.8 0 1 0 5.2 34 Z"/>
    <path class="gap" d="M14.2 40 A2.8 2.8 0 1 0 19.8 40 A2.8 2.8 0 1 0 14.2 40 Z"/>
    <path d="M14.2 40 A2.8 2.8 0 1 0 19.8 40 A2.8 2.8 0 1 0 14.2 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s ac" d="M24.04 25.55 A2.5 2.5 0 0 1 27.96 22.45 L42.96 41.45 A2.5 2.5 0 0 1 39.04 44.55 Z"/>
    </g>
    <g data-part="star">
    <path class="s ac" d="M18.6 1.6 L23.01 10.53 L32.87 11.96 L25.73 18.92 L27.42 28.74 L18.6 24.1 L9.78 28.74 L11.47 18.92 L4.33 11.96 L14.19 10.53 Z"/>
    </g>
    <g data-part="dust">
    <path class="s" d="M5.2 34 A2.8 2.8 0 1 0 10.8 34 A2.8 2.8 0 1 0 5.2 34 Z"/>
    <path class="s" d="M14.2 40 A2.8 2.8 0 1 0 19.8 40 A2.8 2.8 0 1 0 14.2 40 Z"/>
    </g>
    </g>`,
  pen: { 0: "M25.38 23.22 L41.62 43.78", 1: [8, 7] },
  parts: { all: null, stick: "all", star: "all", dust: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [41, 43], amp: 12, cycles: 2, tone: "none", sfx: "sparkle" },
  ],
};
