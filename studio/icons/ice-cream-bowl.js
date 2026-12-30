// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ice-cream-bowl", label: "Ice cream bowl", group: "Food", story: "Scoops wobble", color: "#FF5C93", accent: "#4A90FF",
  body: "food", size: 0.5,
  glass: { front: ["bowl"], back: ["scoops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="scoops">
    <path class="sh" d="M7 19.4 A8.4 8.4 0 1 0 23.8 19.4 A8.4 8.4 0 1 0 7 19.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7 19.4 A8.4 8.4 0 1 0 23.8 19.4 A8.4 8.4 0 1 0 7 19.4 Z" fill="#FF5C93"/>
    <path class="sh" d="M24.2 19.4 A8.4 8.4 0 1 0 41 19.4 A8.4 8.4 0 1 0 24.2 19.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24.2 19.4 A8.4 8.4 0 1 0 41 19.4 A8.4 8.4 0 1 0 24.2 19.4 Z" fill="#FF5C93"/>
    <path class="sh" d="M15.6 12 A8.4 8.4 0 1 0 32.4 12 A8.4 8.4 0 1 0 15.6 12 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M15.6 12 A8.4 8.4 0 1 0 32.4 12 A8.4 8.4 0 1 0 15.6 12 Z" fill="#FF5C93"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M5 25 H43 C43 34 37 38 29 38.6 V41 H33 A1.8 1.8 0 0 1 33 44.6 H15 A1.8 1.8 0 0 1 15 41 H19 V38.6 C11 38 5 34 5 25 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5 25 H43 C43 34 37 38 29 38.6 V41 H33 A1.8 1.8 0 0 1 33 44.6 H15 A1.8 1.8 0 0 1 15 41 H19 V38.6 C11 38 5 34 5 25 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="scoops">
    <path class="gap" d="M7 19.4 A8.4 8.4 0 1 0 23.8 19.4 A8.4 8.4 0 1 0 7 19.4 Z"/>
    <path d="M7 19.4 A8.4 8.4 0 1 0 23.8 19.4 A8.4 8.4 0 1 0 7 19.4 Z"/>
    <path class="gap" d="M24.2 19.4 A8.4 8.4 0 1 0 41 19.4 A8.4 8.4 0 1 0 24.2 19.4 Z"/>
    <path d="M24.2 19.4 A8.4 8.4 0 1 0 41 19.4 A8.4 8.4 0 1 0 24.2 19.4 Z"/>
    <path class="gap" d="M15.6 12 A8.4 8.4 0 1 0 32.4 12 A8.4 8.4 0 1 0 15.6 12 Z"/>
    <path d="M15.6 12 A8.4 8.4 0 1 0 32.4 12 A8.4 8.4 0 1 0 15.6 12 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M5 25 H43 C43 34 37 38 29 38.6 V41 H33 A1.8 1.8 0 0 1 33 44.6 H15 A1.8 1.8 0 0 1 15 41 H19 V38.6 C11 38 5 34 5 25 Z"/>
    <path d="M5 25 H43 C43 34 37 38 29 38.6 V41 H33 A1.8 1.8 0 0 1 33 44.6 H15 A1.8 1.8 0 0 1 15 41 H19 V38.6 C11 38 5 34 5 25 Z"/>
    </g>`,
  line: `
    <g data-part="scoops">
    <path class="s" d="M7 19.4 A8.4 8.4 0 1 0 23.8 19.4 A8.4 8.4 0 1 0 7 19.4 Z"/>
    <path class="s" d="M24.2 19.4 A8.4 8.4 0 1 0 41 19.4 A8.4 8.4 0 1 0 24.2 19.4 Z"/>
    <path class="s" d="M15.6 12 A8.4 8.4 0 1 0 32.4 12 A8.4 8.4 0 1 0 15.6 12 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s ac" d="M5 25 H43 C43 34 37 38 29 38.6 V41 H33 A1.8 1.8 0 0 1 33 44.6 H15 A1.8 1.8 0 0 1 15 41 H19 V38.6 C11 38 5 34 5 25 Z"/>
    </g>`,
  pen: { 3: [44.6, 7.4] },
  parts: { scoops: null, bowl: null },
  motion: [
    { verb: "ring", part: "scoops", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "ice" },
  ],
};
