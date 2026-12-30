// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sun-hat", label: "Sun hat", group: "Clothing", story: "Shade for the face", color: "#FFBE2E", accent: "#FF5263",
  body: "cloth", size: 0.2,
  glass: { front: ["brim", "crown"], back: ["band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="brim">
    <path class="sh" d="M3 31 C6 27 42 27 45 31 C45 37 36 41 24 41 C12 41 3 37 3 31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3 31 C6 27 42 27 45 31 C45 37 36 41 24 41 C12 41 3 37 3 31 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="crown">
    <path class="sh" d="M12 29 C11 16 16 8 24 8 C32 8 37 16 36 29 C30 32 18 32 12 29 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 29 C11 16 16 8 24 8 C32 8 37 16 36 29 C30 32 18 32 12 29 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="band">
    <path class="sh" d="M11.6 23 C18 26 30 26 36.4 23 L36.4 30 C30 33 18 33 11.6 30 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11.6 23 C18 26 30 26 36.4 23 L36.4 30 C30 33 18 33 11.6 30 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="brim">
    <path class="gap" d="M3 31 C6 27 42 27 45 31 C45 37 36 41 24 41 C12 41 3 37 3 31 Z"/>
    <path d="M3 31 C6 27 42 27 45 31 C45 37 36 41 24 41 C12 41 3 37 3 31 Z"/>
    </g>
    <g data-part="crown">
    <path class="gap" d="M12 29 C11 16 16 8 24 8 C32 8 37 16 36 29 C30 32 18 32 12 29 Z"/>
    <path d="M12 29 C11 16 16 8 24 8 C32 8 37 16 36 29 C30 32 18 32 12 29 Z"/>
    </g>
    <g data-part="band">
    <path class="gap" d="M11.6 23 C18 26 30 26 36.4 23 L36.4 30 C30 33 18 33 11.6 30 Z"/>
    <path d="M11.6 23 C18 26 30 26 36.4 23 L36.4 30 C30 33 18 33 11.6 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="brim">
    <path class="s" d="M3 31 C6 27 42 27 45 31 C45 37 36 41 24 41 C12 41 3 37 3 31 Z"/>
    </g>
    <g data-part="crown">
    <path class="s" d="M12 29 C11 16 16 8 24 8 C32 8 37 16 36 29 C30 32 18 32 12 29 Z"/>
    </g>
    <g data-part="band">
    <path class="s ac" d="M11.6 23 C18 26 30 26 36.4 23 L36.4 30 C30 33 18 33 11.6 30 Z"/>
    </g>
    </g>`,
  pen: { 0: "M43.83 33.39 L33.92 33.94 Q24 34.5 14.08 33.94 L4.17 33.39", 1: [35.6, 6.2], 2: "M35.93 26.97 L31.95 27.83 Q29.33 28.4 26.67 28.57 Q24 28.75 21.33 28.57 Q18.67 28.4 16.05 27.83 L12.07 26.97" },
  parts: { all: null, brim: "all", crown: "all", band: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 40], amp: 8, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
