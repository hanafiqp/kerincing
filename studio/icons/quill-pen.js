// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "quill-pen", label: "Quill pen", group: "Desk & paper", story: "Scratches across the page", color: "#FF5C93", accent: "#26315C",
  body: "wood", size: 0.1,
  glass: { front: ["feather"], back: ["nib"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nib">
    <path class="sh" d="M16.54 30.61 Q15.47 29.71 14.57 30.78 L5.38 41.64 Q4.47 42.71 5.54 43.61 L6.46 44.39 Q7.53 45.29 8.43 44.22 L17.62 33.36 Q18.53 32.29 17.46 31.39 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M16.54 30.61 Q15.47 29.71 14.57 30.78 L5.38 41.64 Q4.47 42.71 5.54 43.61 L6.46 44.39 Q7.53 45.29 8.43 44.22 L17.62 33.36 Q18.53 32.29 17.46 31.39 Z" fill="#26315C"/>
    </g>
    <g data-part="feather">
    <path class="sh" d="M44 3 C45 17 40 28 28 32 C23 34 18 33 15 33 C15 21 23 8 44 3 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M44 3 C45 17 40 28 28 32 C23 34 18 33 15 33 C15 21 23 8 44 3 Z" fill="#FF5C93"/>
    <path d="M18 30 L34 14 M27 21 L35 22 M23 26 L30 28" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nib">
    <path class="gap" d="M16.54 30.61 Q15.47 29.71 14.57 30.78 L5.38 41.64 Q4.47 42.71 5.54 43.61 L6.46 44.39 Q7.53 45.29 8.43 44.22 L17.62 33.36 Q18.53 32.29 17.46 31.39 Z"/>
    <path d="M16.54 30.61 Q15.47 29.71 14.57 30.78 L5.38 41.64 Q4.47 42.71 5.54 43.61 L6.46 44.39 Q7.53 45.29 8.43 44.22 L17.62 33.36 Q18.53 32.29 17.46 31.39 Z"/>
    </g>
    <g data-part="feather">
    <path class="gap" d="M44 3 C45 17 40 28 28 32 C23 34 18 33 15 33 C15 21 23 8 44 3 Z"/>
    <path d="M44 3 C45 17 40 28 28 32 C23 34 18 33 15 33 C15 21 23 8 44 3 Z"/>
    <path class="ko" d="M18.07 30.07 Q18.99 30.99 19.91 30.07 L34.07 15.91 Q34.99 14.99 34.07 14.07 L33.93 13.93 Q33.01 13.01 32.09 13.93 L17.93 28.09 Q17.01 29.01 17.93 29.93 Z"/>
    <path class="ko" d="M26.99 21.1 Q26.83 22.39 28.12 22.55 L33.54 23.23 Q34.83 23.39 34.99 22.1 L35.01 21.9 Q35.17 20.61 33.88 20.45 L28.46 19.77 Q27.17 19.61 27.01 20.9 Z"/>
    <path class="ko" d="M22.97 26.1 Q22.61 27.35 23.86 27.71 L28.36 28.99 Q29.61 29.35 29.97 28.1 L30.03 27.9 Q30.39 26.65 29.14 26.29 L24.64 25.01 Q23.39 24.65 23.03 25.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nib">
    <path class="s ac" d="M16.54 30.61 Q15.47 29.71 14.57 30.78 L5.38 41.64 Q4.47 42.71 5.54 43.61 L6.46 44.39 Q7.53 45.29 8.43 44.22 L17.62 33.36 Q18.53 32.29 17.46 31.39 Z"/>
    </g>
    <g data-part="feather">
    <path class="s" d="M44 3 C45 17 40 28 28 32 C23 34 18 33 15 33 C15 21 23 8 44 3 Z"/>
    <path d="M18 30 L34 14 M27 21 L35 22 M23 26 L30 28"/>
    </g>
    </g>`,
  pen: { 0: "M17 31 L6 44", 1: [2, 6.7] },
  parts: { all: null, nib: "all", feather: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [6, 44], amp: 9, cycles: 2, tone: "none", sfx: "write" },
  ],
};
