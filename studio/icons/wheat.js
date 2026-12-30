// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wheat", label: "Wheat", group: "Fruits & vegetables", story: "Sways in the field", color: "#E8B02E", accent: "#C98A2A",
  body: "plant", size: 0.2,
  glass: { front: ["ears"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M21.8 38 A2.2 2.2 0 0 1 26.2 38 L26.2 45 A2.2 2.2 0 0 1 21.8 45 Z" fill="#996b2c" transform="translate(0 1.6)"/>
    <path d="M21.8 38 A2.2 2.2 0 0 1 26.2 38 L26.2 45 A2.2 2.2 0 0 1 21.8 45 Z" fill="#C98A2A"/>
    </g>
    <g data-part="ears">
    <path class="sh" d="M24 3 C28.4 6.4 28.4 11 24 14.4 C19.6 11 19.6 6.4 24 3 Z" fill="#b0872f" transform="translate(0 1.6)"/>
    <path d="M24 3 C28.4 6.4 28.4 11 24 14.4 C19.6 11 19.6 6.4 24 3 Z" fill="#E8B02E"/>
    <path class="sh" d="M22.4 24 C15.4 23.6 11.4 19.6 11.4 13.6 C18 13.6 22 17.6 22.4 24 Z" fill="#b0872f" transform="translate(0 1.6)"/>
    <path d="M22.4 24 C15.4 23.6 11.4 19.6 11.4 13.6 C18 13.6 22 17.6 22.4 24 Z" fill="#E8B02E"/>
    <path class="sh" d="M25.6 24 C32.6 23.6 36.6 19.6 36.6 13.6 C30 13.6 26 17.6 25.6 24 Z" fill="#b0872f" transform="translate(0 1.6)"/>
    <path d="M25.6 24 C32.6 23.6 36.6 19.6 36.6 13.6 C30 13.6 26 17.6 25.6 24 Z" fill="#E8B02E"/>
    <path class="sh" d="M22.4 37 C15.4 36.6 11.4 32.6 11.4 26.6 C18 26.6 22 30.6 22.4 37 Z" fill="#b0872f" transform="translate(0 1.6)"/>
    <path d="M22.4 37 C15.4 36.6 11.4 32.6 11.4 26.6 C18 26.6 22 30.6 22.4 37 Z" fill="#E8B02E"/>
    <path class="sh" d="M25.6 37 C32.6 36.6 36.6 32.6 36.6 26.6 C30 26.6 26 30.6 25.6 37 Z" fill="#b0872f" transform="translate(0 1.6)"/>
    <path d="M25.6 37 C32.6 36.6 36.6 32.6 36.6 26.6 C30 26.6 26 30.6 25.6 37 Z" fill="#E8B02E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M21.8 38 A2.2 2.2 0 0 1 26.2 38 L26.2 45 A2.2 2.2 0 0 1 21.8 45 Z"/>
    <path d="M21.8 38 A2.2 2.2 0 0 1 26.2 38 L26.2 45 A2.2 2.2 0 0 1 21.8 45 Z"/>
    </g>
    <g data-part="ears">
    <path class="gap" d="M24 3 C28.4 6.4 28.4 11 24 14.4 C19.6 11 19.6 6.4 24 3 Z"/>
    <path d="M24 3 C28.4 6.4 28.4 11 24 14.4 C19.6 11 19.6 6.4 24 3 Z"/>
    <path class="gap" d="M22.4 24 C15.4 23.6 11.4 19.6 11.4 13.6 C18 13.6 22 17.6 22.4 24 Z"/>
    <path d="M22.4 24 C15.4 23.6 11.4 19.6 11.4 13.6 C18 13.6 22 17.6 22.4 24 Z"/>
    <path class="gap" d="M25.6 24 C32.6 23.6 36.6 19.6 36.6 13.6 C30 13.6 26 17.6 25.6 24 Z"/>
    <path d="M25.6 24 C32.6 23.6 36.6 19.6 36.6 13.6 C30 13.6 26 17.6 25.6 24 Z"/>
    <path class="gap" d="M22.4 37 C15.4 36.6 11.4 32.6 11.4 26.6 C18 26.6 22 30.6 22.4 37 Z"/>
    <path d="M22.4 37 C15.4 36.6 11.4 32.6 11.4 26.6 C18 26.6 22 30.6 22.4 37 Z"/>
    <path class="gap" d="M25.6 37 C32.6 36.6 36.6 32.6 36.6 26.6 C30 26.6 26 30.6 25.6 37 Z"/>
    <path d="M25.6 37 C32.6 36.6 36.6 32.6 36.6 26.6 C30 26.6 26 30.6 25.6 37 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M21.8 38 A2.2 2.2 0 0 1 26.2 38 L26.2 45 A2.2 2.2 0 0 1 21.8 45 Z"/>
    </g>
    <g data-part="ears">
    <path class="s" d="M24 3 C28.4 6.4 28.4 11 24 14.4 C19.6 11 19.6 6.4 24 3 Z"/>
    <path class="s" d="M22.4 24 C15.4 23.6 11.4 19.6 11.4 13.6 C18 13.6 22 17.6 22.4 24 Z"/>
    <path class="s" d="M25.6 24 C32.6 23.6 36.6 19.6 36.6 13.6 C30 13.6 26 17.6 25.6 24 Z"/>
    <path class="s" d="M22.4 37 C15.4 36.6 11.4 32.6 11.4 26.6 C18 26.6 22 30.6 22.4 37 Z"/>
    <path class="s" d="M25.6 37 C32.6 36.6 36.6 32.6 36.6 26.6 C30 26.6 26 30.6 25.6 37 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 37.3 L24 45.7", 1: "M22.63 4.88 L23.32 6.77 Q24 8.66 23.35 10.56 L22.66 12.57" },
  parts: { all: null, stem: "all", ears: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 9, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
