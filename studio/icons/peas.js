// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "peas", label: "Peas", group: "Fruits & vegetables", story: "Pop out of the pod", color: "#2FC274", accent: "#8FDB4A",
  body: "food", size: 0.1,
  glass: { front: ["pod"], back: ["peas"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pod">
    <path class="sh" d="M4 12 C6 9 9.4 8.6 12 10 C14 26 24 35 40 36 C43 37 44.4 39 44 42 C22 47 1 33 4 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 12 C6 9 9.4 8.6 12 10 C14 26 24 35 40 36 C43 37 44.4 39 44 42 C22 47 1 33 4 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="peas">
    <path class="sh" d="M12.2 15 A6.4 6.4 0 1 0 25 15 A6.4 6.4 0 1 0 12.2 15 Z" fill="#6ea743" transform="translate(0 1.6)"/>
    <path d="M12.2 15 A6.4 6.4 0 1 0 25 15 A6.4 6.4 0 1 0 12.2 15 Z" fill="#8FDB4A"/>
    <path class="sh" d="M20.6 22.4 A6.4 6.4 0 1 0 33.4 22.4 A6.4 6.4 0 1 0 20.6 22.4 Z" fill="#6ea743" transform="translate(0 1.6)"/>
    <path d="M20.6 22.4 A6.4 6.4 0 1 0 33.4 22.4 A6.4 6.4 0 1 0 20.6 22.4 Z" fill="#8FDB4A"/>
    <path class="sh" d="M31.2 27.4 A5.8 5.8 0 1 0 42.8 27.4 A5.8 5.8 0 1 0 31.2 27.4 Z" fill="#6ea743" transform="translate(0 1.6)"/>
    <path d="M31.2 27.4 A5.8 5.8 0 1 0 42.8 27.4 A5.8 5.8 0 1 0 31.2 27.4 Z" fill="#8FDB4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pod">
    <path class="gap" d="M4 12 C6 9 9.4 8.6 12 10 C14 26 24 35 40 36 C43 37 44.4 39 44 42 C22 47 1 33 4 12 Z"/>
    <path d="M4 12 C6 9 9.4 8.6 12 10 C14 26 24 35 40 36 C43 37 44.4 39 44 42 C22 47 1 33 4 12 Z"/>
    </g>
    <g data-part="peas">
    <path class="gap" d="M12.2 15 A6.4 6.4 0 1 0 25 15 A6.4 6.4 0 1 0 12.2 15 Z"/>
    <path d="M12.2 15 A6.4 6.4 0 1 0 25 15 A6.4 6.4 0 1 0 12.2 15 Z"/>
    <path class="gap" d="M20.6 22.4 A6.4 6.4 0 1 0 33.4 22.4 A6.4 6.4 0 1 0 20.6 22.4 Z"/>
    <path d="M20.6 22.4 A6.4 6.4 0 1 0 33.4 22.4 A6.4 6.4 0 1 0 20.6 22.4 Z"/>
    <path class="gap" d="M31.2 27.4 A5.8 5.8 0 1 0 42.8 27.4 A5.8 5.8 0 1 0 31.2 27.4 Z"/>
    <path d="M31.2 27.4 A5.8 5.8 0 1 0 42.8 27.4 A5.8 5.8 0 1 0 31.2 27.4 Z"/>
    </g>`,
  line: `
    <g data-part="pod">
    <path class="s" d="M4 12 C6 9 9.4 8.6 12 10 C14 26 24 35 40 36 C43 37 44.4 39 44 42 C22 47 1 33 4 12 Z"/>
    </g>
    <g data-part="peas">
    <path class="s ac" d="M12.2 15 A6.4 6.4 0 1 0 25 15 A6.4 6.4 0 1 0 12.2 15 Z"/>
    <path class="s ac" d="M20.6 22.4 A6.4 6.4 0 1 0 33.4 22.4 A6.4 6.4 0 1 0 20.6 22.4 Z"/>
    <path class="s ac" d="M31.2 27.4 A5.8 5.8 0 1 0 42.8 27.4 A5.8 5.8 0 1 0 31.2 27.4 Z"/>
    </g>`,
  pen: { 0: [60.8, 7.4] },
  parts: { pod: null, peas: null },
  motion: [
    { verb: "slide", part: "peas", by: [2, -2.6], hold: 50, sfx: "pop" },
  ],
};
