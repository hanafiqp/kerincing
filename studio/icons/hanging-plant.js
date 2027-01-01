// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hanging-plant", label: "Hanging plant", group: "Plants", story: "Higher than the cat can jump", color: "#2FC274", accent: "#FF8A3D",
  body: "plant", size: 0.4,
  glass: { front: ["pot"], back: ["cords"], top: ["vines"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cords">
    <path class="sh" d="M22.78 3.12 A1.5 1.5 0 0 1 25.22 4.88 L12.22 22.88 A1.5 1.5 0 0 1 9.78 21.12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.78 3.12 A1.5 1.5 0 0 1 25.22 4.88 L12.22 22.88 A1.5 1.5 0 0 1 9.78 21.12 Z" fill="#7C8DB5"/>
    <path class="sh" d="M22.78 4.88 A1.5 1.5 0 0 1 25.22 3.12 L38.22 21.12 A1.5 1.5 0 0 1 35.78 22.88 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.78 4.88 A1.5 1.5 0 0 1 25.22 3.12 L38.22 21.12 A1.5 1.5 0 0 1 35.78 22.88 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="pot">
    <path class="sh" d="M8 20 H40 A16 13 0 0 1 24 34 A16 13 0 0 1 8 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 20 H40 A16 13 0 0 1 24 34 A16 13 0 0 1 8 20 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="vines">
    <path class="sh" d="M10.53 23.69 A1.5 1.5 0 0 1 13.47 24.31 L10.47 38.31 A1.5 1.5 0 0 1 7.53 37.69 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10.53 23.69 A1.5 1.5 0 0 1 13.47 24.31 L10.47 38.31 A1.5 1.5 0 0 1 7.53 37.69 Z" fill="#2FC274"/>
    <path class="sh" d="M22.5 32 A1.5 1.5 0 0 1 25.5 32 L25.5 42 A1.5 1.5 0 0 1 22.5 42 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22.5 32 A1.5 1.5 0 0 1 25.5 32 L25.5 42 A1.5 1.5 0 0 1 22.5 42 Z" fill="#2FC274"/>
    <path class="sh" d="M34.53 24.31 A1.5 1.5 0 0 1 37.47 23.69 L40.47 37.69 A1.5 1.5 0 0 1 37.53 38.31 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M34.53 24.31 A1.5 1.5 0 0 1 37.47 23.69 L40.47 37.69 A1.5 1.5 0 0 1 37.53 38.31 Z" fill="#2FC274"/>
    <path class="sh" d="M3.2 33 A3.2 3.2 0 1 0 9.6 33 A3.2 3.2 0 1 0 3.2 33 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3.2 33 A3.2 3.2 0 1 0 9.6 33 A3.2 3.2 0 1 0 3.2 33 Z" fill="#2FC274"/>
    <path class="sh" d="M7.8 41 A3.2 3.2 0 1 0 14.2 41 A3.2 3.2 0 1 0 7.8 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.8 41 A3.2 3.2 0 1 0 14.2 41 A3.2 3.2 0 1 0 7.8 41 Z" fill="#2FC274"/>
    <path class="sh" d="M17.8 38 A3.2 3.2 0 1 0 24.2 38 A3.2 3.2 0 1 0 17.8 38 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17.8 38 A3.2 3.2 0 1 0 24.2 38 A3.2 3.2 0 1 0 17.8 38 Z" fill="#2FC274"/>
    <path class="sh" d="M23.4 43 A3 3 0 1 0 29.4 43 A3 3 0 1 0 23.4 43 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M23.4 43 A3 3 0 1 0 29.4 43 A3 3 0 1 0 23.4 43 Z" fill="#2FC274"/>
    <path class="sh" d="M38.4 33 A3.2 3.2 0 1 0 44.8 33 A3.2 3.2 0 1 0 38.4 33 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M38.4 33 A3.2 3.2 0 1 0 44.8 33 A3.2 3.2 0 1 0 38.4 33 Z" fill="#2FC274"/>
    <path class="sh" d="M33.8 41 A3.2 3.2 0 1 0 40.2 41 A3.2 3.2 0 1 0 33.8 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M33.8 41 A3.2 3.2 0 1 0 40.2 41 A3.2 3.2 0 1 0 33.8 41 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cords">
    <path class="gap" d="M22.78 3.12 A1.5 1.5 0 0 1 25.22 4.88 L12.22 22.88 A1.5 1.5 0 0 1 9.78 21.12 Z"/>
    <path d="M22.78 3.12 A1.5 1.5 0 0 1 25.22 4.88 L12.22 22.88 A1.5 1.5 0 0 1 9.78 21.12 Z"/>
    <path class="gap" d="M22.78 4.88 A1.5 1.5 0 0 1 25.22 3.12 L38.22 21.12 A1.5 1.5 0 0 1 35.78 22.88 Z"/>
    <path d="M22.78 4.88 A1.5 1.5 0 0 1 25.22 3.12 L38.22 21.12 A1.5 1.5 0 0 1 35.78 22.88 Z"/>
    </g>
    <g data-part="pot">
    <path class="gap" d="M8 20 H40 A16 13 0 0 1 24 34 A16 13 0 0 1 8 20 Z"/>
    <path d="M8 20 H40 A16 13 0 0 1 24 34 A16 13 0 0 1 8 20 Z"/>
    </g>
    <g data-part="vines">
    <path class="gap" d="M10.53 23.69 A1.5 1.5 0 0 1 13.47 24.31 L10.47 38.31 A1.5 1.5 0 0 1 7.53 37.69 Z"/>
    <path d="M10.53 23.69 A1.5 1.5 0 0 1 13.47 24.31 L10.47 38.31 A1.5 1.5 0 0 1 7.53 37.69 Z"/>
    <path class="gap" d="M22.5 32 A1.5 1.5 0 0 1 25.5 32 L25.5 42 A1.5 1.5 0 0 1 22.5 42 Z"/>
    <path d="M22.5 32 A1.5 1.5 0 0 1 25.5 32 L25.5 42 A1.5 1.5 0 0 1 22.5 42 Z"/>
    <path class="gap" d="M34.53 24.31 A1.5 1.5 0 0 1 37.47 23.69 L40.47 37.69 A1.5 1.5 0 0 1 37.53 38.31 Z"/>
    <path d="M34.53 24.31 A1.5 1.5 0 0 1 37.47 23.69 L40.47 37.69 A1.5 1.5 0 0 1 37.53 38.31 Z"/>
    <path class="gap" d="M3.2 33 A3.2 3.2 0 1 0 9.6 33 A3.2 3.2 0 1 0 3.2 33 Z"/>
    <path d="M3.2 33 A3.2 3.2 0 1 0 9.6 33 A3.2 3.2 0 1 0 3.2 33 Z"/>
    <path class="gap" d="M7.8 41 A3.2 3.2 0 1 0 14.2 41 A3.2 3.2 0 1 0 7.8 41 Z"/>
    <path d="M7.8 41 A3.2 3.2 0 1 0 14.2 41 A3.2 3.2 0 1 0 7.8 41 Z"/>
    <path class="gap" d="M17.8 38 A3.2 3.2 0 1 0 24.2 38 A3.2 3.2 0 1 0 17.8 38 Z"/>
    <path d="M17.8 38 A3.2 3.2 0 1 0 24.2 38 A3.2 3.2 0 1 0 17.8 38 Z"/>
    <path class="gap" d="M23.4 43 A3 3 0 1 0 29.4 43 A3 3 0 1 0 23.4 43 Z"/>
    <path d="M23.4 43 A3 3 0 1 0 29.4 43 A3 3 0 1 0 23.4 43 Z"/>
    <path class="gap" d="M38.4 33 A3.2 3.2 0 1 0 44.8 33 A3.2 3.2 0 1 0 38.4 33 Z"/>
    <path d="M38.4 33 A3.2 3.2 0 1 0 44.8 33 A3.2 3.2 0 1 0 38.4 33 Z"/>
    <path class="gap" d="M33.8 41 A3.2 3.2 0 1 0 40.2 41 A3.2 3.2 0 1 0 33.8 41 Z"/>
    <path d="M33.8 41 A3.2 3.2 0 1 0 40.2 41 A3.2 3.2 0 1 0 33.8 41 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cords">
    <path class="s ac" d="M22.78 3.12 A1.5 1.5 0 0 1 25.22 4.88 L12.22 22.88 A1.5 1.5 0 0 1 9.78 21.12 Z"/>
    <path class="s ac" d="M22.78 4.88 A1.5 1.5 0 0 1 25.22 3.12 L38.22 21.12 A1.5 1.5 0 0 1 35.78 22.88 Z"/>
    </g>
    <g data-part="pot">
    <path class="s ac" d="M8 20 H40 A16 13 0 0 1 24 34 A16 13 0 0 1 8 20 Z"/>
    </g>
    <g data-part="vines">
    <path class="s" d="M10.53 23.69 A1.5 1.5 0 0 1 13.47 24.31 L10.47 38.31 A1.5 1.5 0 0 1 7.53 37.69 Z"/>
    <path class="s" d="M22.5 32 A1.5 1.5 0 0 1 25.5 32 L25.5 42 A1.5 1.5 0 0 1 22.5 42 Z"/>
    <path class="s" d="M34.53 24.31 A1.5 1.5 0 0 1 37.47 23.69 L40.47 37.69 A1.5 1.5 0 0 1 37.53 38.31 Z"/>
    <path class="s" d="M3.2 33 A3.2 3.2 0 1 0 9.6 33 A3.2 3.2 0 1 0 3.2 33 Z"/>
    <path class="s" d="M7.8 41 A3.2 3.2 0 1 0 14.2 41 A3.2 3.2 0 1 0 7.8 41 Z"/>
    <path class="s" d="M17.8 38 A3.2 3.2 0 1 0 24.2 38 A3.2 3.2 0 1 0 17.8 38 Z"/>
    <path class="s" d="M23.4 43 A3 3 0 1 0 29.4 43 A3 3 0 1 0 23.4 43 Z"/>
    <path class="s" d="M38.4 33 A3.2 3.2 0 1 0 44.8 33 A3.2 3.2 0 1 0 38.4 33 Z"/>
    <path class="s" d="M33.8 41 A3.2 3.2 0 1 0 40.2 41 A3.2 3.2 0 1 0 33.8 41 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 4 L11 22", 1: "M24 4 L37 22", 2: [12.8, 6.2], 3: "M12 24 L9 38", 4: "M24 32 L24 42", 5: "M36 24 L39 38" },
  parts: { all: null, cords: "all", pot: "all", vines: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
