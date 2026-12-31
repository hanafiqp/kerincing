// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "border-none", label: "Border none", group: "Borders & spacing", story: "Nothing but dots", color: "#7C8DB5", accent: "#B4C0DC",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z" fill="#B4C0DC"/>
    <path class="sh" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#B4C0DC"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="gap" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path class="gap" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="gap" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path class="gap" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    <path d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    <path class="gap" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path class="gap" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="gap" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path class="gap" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="s ac" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path class="s ac" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="s ac" d="M3.77 24 A3.23 3.23 0 1 0 10.23 24 A3.23 3.23 0 1 0 3.77 24 Z"/>
    <path class="s ac" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    <path class="s ac" d="M37.77 24 A3.23 3.23 0 1 0 44.23 24 A3.23 3.23 0 1 0 37.77 24 Z"/>
    <path class="s ac" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="s ac" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path class="s ac" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>`,
  pen: { 0: "M6.5 7 L7.5 7", 1: "M23.5 7 L24.5 7", 2: "M40.5 7 L41.5 7", 3: "M6.5 24 L7.5 24", 4: "M23.5 24 L24.5 24", 5: "M40.5 24 L41.5 24", 6: "M6.5 41 L7.5 41", 7: "M23.5 41 L24.5 41", 8: "M40.5 41 L41.5 41" },
  parts: { dots: null },
  motion: [
    { verb: "pop", part: "dots", scale: 0.9, sfx: "erase" },
  ],
};
