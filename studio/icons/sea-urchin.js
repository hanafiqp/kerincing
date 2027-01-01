// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sea-urchin", label: "Sea urchin", group: "Sea animals", story: "Watch your step", color: "#8B5CF6", accent: "#FF5C93",
  body: "creature", size: 0.1,
  glass: { front: ["spikes"], back: ["body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="spikes">
    <path class="sh" d="M11.47 27.83 A1.6 1.6 0 0 1 12.77 30.75 L6.75 33.43 A1.6 1.6 0 0 1 5.44 30.51 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11.47 27.83 A1.6 1.6 0 0 1 12.77 30.75 L6.75 33.43 A1.6 1.6 0 0 1 5.44 30.51 Z" fill="#8B5CF6"/>
    <path class="sh" d="M11.77 19.3 A1.6 1.6 0 0 1 11 22.41 L4.6 20.81 A1.6 1.6 0 0 1 5.37 17.71 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11.77 19.3 A1.6 1.6 0 0 1 11 22.41 L4.6 20.81 A1.6 1.6 0 0 1 5.37 17.71 Z" fill="#8B5CF6"/>
    <path class="sh" d="M17.26 12.77 A1.6 1.6 0 0 1 14.74 14.74 L10.67 9.54 A1.6 1.6 0 0 1 13.19 7.57 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M17.26 12.77 A1.6 1.6 0 0 1 14.74 14.74 L10.67 9.54 A1.6 1.6 0 0 1 13.19 7.57 Z" fill="#8B5CF6"/>
    <path class="sh" d="M25.6 11 A1.6 1.6 0 0 1 22.4 11 L22.4 4.4 A1.6 1.6 0 0 1 25.6 4.4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25.6 11 A1.6 1.6 0 0 1 22.4 11 L22.4 4.4 A1.6 1.6 0 0 1 25.6 4.4 Z" fill="#8B5CF6"/>
    <path class="sh" d="M33.26 14.74 A1.6 1.6 0 0 1 30.74 12.77 L34.81 7.57 A1.6 1.6 0 0 1 37.33 9.54 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M33.26 14.74 A1.6 1.6 0 0 1 30.74 12.77 L34.81 7.57 A1.6 1.6 0 0 1 37.33 9.54 Z" fill="#8B5CF6"/>
    <path class="sh" d="M37 22.41 A1.6 1.6 0 0 1 36.23 19.3 L42.63 17.71 A1.6 1.6 0 0 1 43.4 20.81 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M37 22.41 A1.6 1.6 0 0 1 36.23 19.3 L42.63 17.71 A1.6 1.6 0 0 1 43.4 20.81 Z" fill="#8B5CF6"/>
    <path class="sh" d="M35.23 30.75 A1.6 1.6 0 0 1 36.53 27.83 L42.56 30.51 A1.6 1.6 0 0 1 41.25 33.43 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M35.23 30.75 A1.6 1.6 0 0 1 36.53 27.83 L42.56 30.51 A1.6 1.6 0 0 1 41.25 33.43 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z" fill="#FF5C93"/>
    <circle cx="20.4" cy="21.6" r="1.7" fill="#fff"/>
    <circle cx="27.6" cy="21.6" r="1.7" fill="#fff"/>
    <circle cx="24" cy="27.6" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="spikes">
    <path class="gap" d="M11.47 27.83 A1.6 1.6 0 0 1 12.77 30.75 L6.75 33.43 A1.6 1.6 0 0 1 5.44 30.51 Z"/>
    <path d="M11.47 27.83 A1.6 1.6 0 0 1 12.77 30.75 L6.75 33.43 A1.6 1.6 0 0 1 5.44 30.51 Z"/>
    <path class="gap" d="M11.77 19.3 A1.6 1.6 0 0 1 11 22.41 L4.6 20.81 A1.6 1.6 0 0 1 5.37 17.71 Z"/>
    <path d="M11.77 19.3 A1.6 1.6 0 0 1 11 22.41 L4.6 20.81 A1.6 1.6 0 0 1 5.37 17.71 Z"/>
    <path class="gap" d="M17.26 12.77 A1.6 1.6 0 0 1 14.74 14.74 L10.67 9.54 A1.6 1.6 0 0 1 13.19 7.57 Z"/>
    <path d="M17.26 12.77 A1.6 1.6 0 0 1 14.74 14.74 L10.67 9.54 A1.6 1.6 0 0 1 13.19 7.57 Z"/>
    <path class="gap" d="M25.6 11 A1.6 1.6 0 0 1 22.4 11 L22.4 4.4 A1.6 1.6 0 0 1 25.6 4.4 Z"/>
    <path d="M25.6 11 A1.6 1.6 0 0 1 22.4 11 L22.4 4.4 A1.6 1.6 0 0 1 25.6 4.4 Z"/>
    <path class="gap" d="M33.26 14.74 A1.6 1.6 0 0 1 30.74 12.77 L34.81 7.57 A1.6 1.6 0 0 1 37.33 9.54 Z"/>
    <path d="M33.26 14.74 A1.6 1.6 0 0 1 30.74 12.77 L34.81 7.57 A1.6 1.6 0 0 1 37.33 9.54 Z"/>
    <path class="gap" d="M37 22.41 A1.6 1.6 0 0 1 36.23 19.3 L42.63 17.71 A1.6 1.6 0 0 1 43.4 20.81 Z"/>
    <path d="M37 22.41 A1.6 1.6 0 0 1 36.23 19.3 L42.63 17.71 A1.6 1.6 0 0 1 43.4 20.81 Z"/>
    <path class="gap" d="M35.23 30.75 A1.6 1.6 0 0 1 36.53 27.83 L42.56 30.51 A1.6 1.6 0 0 1 41.25 33.43 Z"/>
    <path d="M35.23 30.75 A1.6 1.6 0 0 1 36.53 27.83 L42.56 30.51 A1.6 1.6 0 0 1 41.25 33.43 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <path d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <circle class="ko" cx="20.4" cy="21.6" r="1.7"/>
    <circle class="ko" cx="27.6" cy="21.6" r="1.7"/>
    <circle class="ko" cx="24" cy="27.6" r="1.7"/>
    </g>`,
  line: `
    <g data-part="spikes">
    <path class="s" d="M11.47 27.83 A1.6 1.6 0 0 1 12.77 30.75 L6.75 33.43 A1.6 1.6 0 0 1 5.44 30.51 Z"/>
    <path class="s" d="M11.77 19.3 A1.6 1.6 0 0 1 11 22.41 L4.6 20.81 A1.6 1.6 0 0 1 5.37 17.71 Z"/>
    <path class="s" d="M17.26 12.77 A1.6 1.6 0 0 1 14.74 14.74 L10.67 9.54 A1.6 1.6 0 0 1 13.19 7.57 Z"/>
    <path class="s" d="M25.6 11 A1.6 1.6 0 0 1 22.4 11 L22.4 4.4 A1.6 1.6 0 0 1 25.6 4.4 Z"/>
    <path class="s" d="M33.26 14.74 A1.6 1.6 0 0 1 30.74 12.77 L34.81 7.57 A1.6 1.6 0 0 1 37.33 9.54 Z"/>
    <path class="s" d="M37 22.41 A1.6 1.6 0 0 1 36.23 19.3 L42.63 17.71 A1.6 1.6 0 0 1 43.4 20.81 Z"/>
    <path class="s" d="M35.23 30.75 A1.6 1.6 0 0 1 36.53 27.83 L42.56 30.51 A1.6 1.6 0 0 1 41.25 33.43 Z"/>
    </g>
    <g data-part="body">
    <path class="s ac" d="M12.6 24 A11.4 11.4 0 1 0 35.4 24 A11.4 11.4 0 1 0 12.6 24 Z"/>
    <circle class="dot" cx="20.4" cy="21.6" r="1.44"/>
    <circle class="dot" cx="27.6" cy="21.6" r="1.44"/>
    <circle class="dot" cx="24" cy="27.6" r="1.44"/>
    </g>`,
  pen: { 0: "M12.22 29.25 L6 32.01", 1: "M11.48 20.88 L4.89 19.23", 2: "M16.06 13.83 L11.87 8.48", 3: "M24 11.1 L24 4.3", 4: "M31.94 13.83 L36.13 8.48", 5: "M36.52 20.88 L43.11 19.23", 6: "M35.78 29.25 L42 32.01", 7: [18.2, 6.2] },
  parts: { spikes: null, body: null },
  motion: [
    { verb: "pop", part: "spikes", scale: 1.08, sfx: "crunch" },
  ],
};
