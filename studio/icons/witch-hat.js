// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "witch-hat", label: "Witch hat", group: "Tales & fantasy", story: "Points at the moon", color: "#8B5CF6", accent: "#FF8A3D",
  body: "cloth", size: 0.3,
  glass: { front: ["hat", "brim"], back: ["band"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hat">
    <path class="sh" d="M9 34 L22 9 C24 4 31 2.6 36 6 L30 11 L37 34 C30 37 16 37 9 34 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9 34 L22 9 C24 4 31 2.6 36 6 L30 11 L37 34 C30 37 16 37 9 34 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="band">
    <path class="sh" d="M11.6 27.4 C18 30 28 30 35 27.4 L37 34 C30 37 16 37 9 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11.6 27.4 C18 30 28 30 35 27.4 L37 34 C30 37 16 37 9 34 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="brim">
    <path class="sh" d="M3 38 C3 34.6 8 33 10 33 C18 37 28 37 37 33 C41 33 45 35 45 38 C45 42 36 44 24 44 C12 44 3 42 3 38 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3 38 C3 34.6 8 33 10 33 C18 37 28 37 37 33 C41 33 45 35 45 38 C45 42 36 44 24 44 C12 44 3 42 3 38 Z" fill="#8B5CF6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hat">
    <path class="gap" d="M9 34 L22 9 C24 4 31 2.6 36 6 L30 11 L37 34 C30 37 16 37 9 34 Z"/>
    <path d="M9 34 L22 9 C24 4 31 2.6 36 6 L30 11 L37 34 C30 37 16 37 9 34 Z"/>
    </g>
    <g data-part="band">
    <path class="gap" d="M11.6 27.4 C18 30 28 30 35 27.4 L37 34 C30 37 16 37 9 34 Z"/>
    <path d="M11.6 27.4 C18 30 28 30 35 27.4 L37 34 C30 37 16 37 9 34 Z"/>
    </g>
    <g data-part="brim">
    <path class="gap" d="M3 38 C3 34.6 8 33 10 33 C18 37 28 37 37 33 C41 33 45 35 45 38 C45 42 36 44 24 44 C12 44 3 42 3 38 Z"/>
    <path d="M3 38 C3 34.6 8 33 10 33 C18 37 28 37 37 33 C41 33 45 35 45 38 C45 42 36 44 24 44 C12 44 3 42 3 38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hat">
    <path class="s" d="M9 34 L22 9 C24 4 31 2.6 36 6 L30 11 L37 34 C30 37 16 37 9 34 Z"/>
    </g>
    <g data-part="band">
    <path class="s ac" d="M11.6 27.4 C18 30 28 30 35 27.4 L37 34 C30 37 16 37 9 34 Z"/>
    </g>
    <g data-part="brim">
    <path class="s" d="M3 38 C3 34.6 8 33 10 33 C18 37 28 37 37 33 C41 33 45 35 45 38 C45 42 36 44 24 44 C12 44 3 42 3 38 Z"/>
    </g>
    </g>`,
  parts: { all: null, hat: "all", band: "all", brim: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 43], amp: 9, cycles: 2, tone: "none", sfx: "sparkle" },
  ],
};
