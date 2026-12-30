// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "makeup-brush", label: "Makeup brush", group: "Home & furniture", story: "Dusts softly", color: "#FF5C93", accent: "#FFBE2E",
  body: "cloth", size: 0.1,
  glass: { front: ["hair"], back: ["ring", "handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hair">
    <path class="sh" d="M36.58 6.69 C40.24 13.55 38.23 20.74 31.43 25.69 L20.1 17.46 C22.7 9.46 28.92 5.32 36.58 6.69 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M36.58 6.69 C40.24 13.55 38.23 20.74 31.43 25.69 L20.1 17.46 C22.7 9.46 28.92 5.32 36.58 6.69 Z" fill="#FF5C93"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M22.79 18.18 L29.91 23.35 A1.6 1.6 36 0 1 30.26 25.59 L27.44 29.47 A1.6 1.6 36 0 1 25.21 29.82 L18.09 24.65 A1.6 1.6 36 0 1 17.74 22.41 L20.56 18.53 A1.6 1.6 36 0 1 22.79 18.18 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.79 18.18 L29.91 23.35 A1.6 1.6 36 0 1 30.26 25.59 L27.44 29.47 A1.6 1.6 36 0 1 25.21 29.82 L18.09 24.65 A1.6 1.6 36 0 1 17.74 22.41 L20.56 18.53 A1.6 1.6 36 0 1 22.79 18.18 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="handle">
    <path class="sh" d="M17.93 24.53 L25.37 29.94 L14.1 41.03 A2 2 36 0 1 10.86 38.68 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M17.93 24.53 L25.37 29.94 L14.1 41.03 A2 2 36 0 1 10.86 38.68 Z" fill="#5B6BB5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hair">
    <path class="gap" d="M36.58 6.69 C40.24 13.55 38.23 20.74 31.43 25.69 L20.1 17.46 C22.7 9.46 28.92 5.32 36.58 6.69 Z"/>
    <path d="M36.58 6.69 C40.24 13.55 38.23 20.74 31.43 25.69 L20.1 17.46 C22.7 9.46 28.92 5.32 36.58 6.69 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M22.79 18.18 L29.91 23.35 A1.6 1.6 36 0 1 30.26 25.59 L27.44 29.47 A1.6 1.6 36 0 1 25.21 29.82 L18.09 24.65 A1.6 1.6 36 0 1 17.74 22.41 L20.56 18.53 A1.6 1.6 36 0 1 22.79 18.18 Z"/>
    <path d="M22.79 18.18 L29.91 23.35 A1.6 1.6 36 0 1 30.26 25.59 L27.44 29.47 A1.6 1.6 36 0 1 25.21 29.82 L18.09 24.65 A1.6 1.6 36 0 1 17.74 22.41 L20.56 18.53 A1.6 1.6 36 0 1 22.79 18.18 Z"/>
    </g>
    <g data-part="handle">
    <path class="gap" d="M17.93 24.53 L25.37 29.94 L14.1 41.03 A2 2 36 0 1 10.86 38.68 Z"/>
    <path d="M17.93 24.53 L25.37 29.94 L14.1 41.03 A2 2 36 0 1 10.86 38.68 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hair">
    <path class="s" d="M36.58 6.69 C40.24 13.55 38.23 20.74 31.43 25.69 L20.1 17.46 C22.7 9.46 28.92 5.32 36.58 6.69 Z"/>
    </g>
    <g data-part="ring">
    <path class="s ac" d="M22.79 18.18 L29.91 23.35 A1.6 1.6 36 0 1 30.26 25.59 L27.44 29.47 A1.6 1.6 36 0 1 25.21 29.82 L18.09 24.65 A1.6 1.6 36 0 1 17.74 22.41 L20.56 18.53 A1.6 1.6 36 0 1 22.79 18.18 Z"/>
    </g>
    <g data-part="handle">
    <path class="s ac" d="M17.93 24.53 L25.37 29.94 L14.1 41.03 A2 2 36 0 1 10.86 38.68 Z"/>
    </g>
    </g>`,
  pen: { 0: [2, 6.2], 2: [14.6, 6.2] },
  parts: { all: null, hair: "all", ring: "all", handle: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [12, 42], amp: 12, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
