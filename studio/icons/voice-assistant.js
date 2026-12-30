// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "voice-assistant", label: "Voice assistant", group: "AI & data", story: "Listening", color: "#FF5C93", accent: "#8B5CF6",
  body: "plastic", size: 0.4,
  glass: { front: ["core"], back: ["wave"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wave">
    <path class="sh" d="M3.5 19 A2.5 2.5 0 0 1 8.5 19 L8.5 29 A2.5 2.5 0 0 1 3.5 29 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3.5 19 A2.5 2.5 0 0 1 8.5 19 L8.5 29 A2.5 2.5 0 0 1 3.5 29 Z" fill="#8B5CF6"/>
    <path class="sh" d="M12.5 11 A2.5 2.5 0 0 1 17.5 11 L17.5 37 A2.5 2.5 0 0 1 12.5 37 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M12.5 11 A2.5 2.5 0 0 1 17.5 11 L17.5 37 A2.5 2.5 0 0 1 12.5 37 Z" fill="#8B5CF6"/>
    <path class="sh" d="M30.5 11 A2.5 2.5 0 0 1 35.5 11 L35.5 37 A2.5 2.5 0 0 1 30.5 37 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M30.5 11 A2.5 2.5 0 0 1 35.5 11 L35.5 37 A2.5 2.5 0 0 1 30.5 37 Z" fill="#8B5CF6"/>
    <path class="sh" d="M39.5 19 A2.5 2.5 0 0 1 44.5 19 L44.5 29 A2.5 2.5 0 0 1 39.5 29 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M39.5 19 A2.5 2.5 0 0 1 44.5 19 L44.5 29 A2.5 2.5 0 0 1 39.5 29 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="core">
    <path class="sh" d="M21.2 5 A2.8 2.8 0 0 1 26.8 5 L26.8 43 A2.8 2.8 0 0 1 21.2 43 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M21.2 5 A2.8 2.8 0 0 1 26.8 5 L26.8 43 A2.8 2.8 0 0 1 21.2 43 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wave">
    <path class="gap" d="M3.5 19 A2.5 2.5 0 0 1 8.5 19 L8.5 29 A2.5 2.5 0 0 1 3.5 29 Z"/>
    <path d="M3.5 19 A2.5 2.5 0 0 1 8.5 19 L8.5 29 A2.5 2.5 0 0 1 3.5 29 Z"/>
    <path class="gap" d="M12.5 11 A2.5 2.5 0 0 1 17.5 11 L17.5 37 A2.5 2.5 0 0 1 12.5 37 Z"/>
    <path d="M12.5 11 A2.5 2.5 0 0 1 17.5 11 L17.5 37 A2.5 2.5 0 0 1 12.5 37 Z"/>
    <path class="gap" d="M30.5 11 A2.5 2.5 0 0 1 35.5 11 L35.5 37 A2.5 2.5 0 0 1 30.5 37 Z"/>
    <path d="M30.5 11 A2.5 2.5 0 0 1 35.5 11 L35.5 37 A2.5 2.5 0 0 1 30.5 37 Z"/>
    <path class="gap" d="M39.5 19 A2.5 2.5 0 0 1 44.5 19 L44.5 29 A2.5 2.5 0 0 1 39.5 29 Z"/>
    <path d="M39.5 19 A2.5 2.5 0 0 1 44.5 19 L44.5 29 A2.5 2.5 0 0 1 39.5 29 Z"/>
    </g>
    <g data-part="core">
    <path class="gap" d="M21.2 5 A2.8 2.8 0 0 1 26.8 5 L26.8 43 A2.8 2.8 0 0 1 21.2 43 Z"/>
    <path d="M21.2 5 A2.8 2.8 0 0 1 26.8 5 L26.8 43 A2.8 2.8 0 0 1 21.2 43 Z"/>
    </g>`,
  line: `
    <g data-part="wave">
    <path class="s ac" d="M3.5 19 A2.5 2.5 0 0 1 8.5 19 L8.5 29 A2.5 2.5 0 0 1 3.5 29 Z"/>
    <path class="s ac" d="M12.5 11 A2.5 2.5 0 0 1 17.5 11 L17.5 37 A2.5 2.5 0 0 1 12.5 37 Z"/>
    <path class="s ac" d="M30.5 11 A2.5 2.5 0 0 1 35.5 11 L35.5 37 A2.5 2.5 0 0 1 30.5 37 Z"/>
    <path class="s ac" d="M39.5 19 A2.5 2.5 0 0 1 44.5 19 L44.5 29 A2.5 2.5 0 0 1 39.5 29 Z"/>
    </g>
    <g data-part="core">
    <path class="s" d="M21.2 5 A2.8 2.8 0 0 1 26.8 5 L26.8 43 A2.8 2.8 0 0 1 21.2 43 Z"/>
    </g>`,
  pen: { 0: "M6 18 L6 30", 1: "M15 10 L15 38", 2: "M33 10 L33 38", 3: "M42 18 L42 30", 4: "M24 3.7 L24 44.3" },
  parts: { wave: null, core: null },
  motion: [
    { verb: "pop", part: "wave", scale: 1.12, sfx: "reed", beats: 2 },
    { verb: "pop", part: "core", scale: 1.06, sfx: "none" },
  ],
};
