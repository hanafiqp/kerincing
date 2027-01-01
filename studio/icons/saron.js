// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "saron", label: "Saron", group: "Indonesia", story: "The bright one in the gamelan", color: "#FFBE2E", accent: "#A9683A",
  body: "metal", size: 1,
  glass: { front: ["keys"], back: ["box", "mallet"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M3 31 H45 L41 43 A2.6 2.6 0 0 1 38.6 44.6 H9.4 A2.6 2.6 0 0 1 7 43 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 31 H45 L41 43 A2.6 2.6 0 0 1 38.6 44.6 H9.4 A2.6 2.6 0 0 1 7 43 Z" fill="#A9683A"/>
    </g>
    <g data-part="keys">
    <path class="sh" d="M6 20 H9.6 A2 2 0 0 1 11.6 22 V30 A2 2 0 0 1 9.6 32 H6 A2 2 0 0 1 4 30 V22 A2 2 0 0 1 6 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 20 H9.6 A2 2 0 0 1 11.6 22 V30 A2 2 0 0 1 9.6 32 H6 A2 2 0 0 1 4 30 V22 A2 2 0 0 1 6 20 Z" fill="#FFBE2E"/>
    <path class="sh" d="M16.6 20 H20.2 A2 2 0 0 1 22.2 22 V30 A2 2 0 0 1 20.2 32 H16.6 A2 2 0 0 1 14.6 30 V22 A2 2 0 0 1 16.6 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.6 20 H20.2 A2 2 0 0 1 22.2 22 V30 A2 2 0 0 1 20.2 32 H16.6 A2 2 0 0 1 14.6 30 V22 A2 2 0 0 1 16.6 20 Z" fill="#FFBE2E"/>
    <path class="sh" d="M27.2 20 H30.8 A2 2 0 0 1 32.8 22 V30 A2 2 0 0 1 30.8 32 H27.2 A2 2 0 0 1 25.2 30 V22 A2 2 0 0 1 27.2 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M27.2 20 H30.8 A2 2 0 0 1 32.8 22 V30 A2 2 0 0 1 30.8 32 H27.2 A2 2 0 0 1 25.2 30 V22 A2 2 0 0 1 27.2 20 Z" fill="#FFBE2E"/>
    <path class="sh" d="M37.8 20 H41.4 A2 2 0 0 1 43.4 22 V30 A2 2 0 0 1 41.4 32 H37.8 A2 2 0 0 1 35.8 30 V22 A2 2 0 0 1 37.8 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M37.8 20 H41.4 A2 2 0 0 1 43.4 22 V30 A2 2 0 0 1 41.4 32 H37.8 A2 2 0 0 1 35.8 30 V22 A2 2 0 0 1 37.8 20 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="mallet">
    <path class="sh" d="M20.73 14.64 A1.8 1.8 0 0 1 19.27 11.36 L37.27 3.36 A1.8 1.8 0 0 1 38.73 6.64 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M20.73 14.64 A1.8 1.8 0 0 1 19.27 11.36 L37.27 3.36 A1.8 1.8 0 0 1 38.73 6.64 Z" fill="#A9683A"/>
    <path class="sh" d="M13.9 10.21 L17.37 8.67 A2.6 2.6 -24 0 1 20.81 9.98 L22.35 13.45 A2.6 2.6 -24 0 1 21.03 16.89 L17.56 18.43 A2.6 2.6 -24 0 1 14.13 17.12 L12.58 13.64 A2.6 2.6 -24 0 1 13.9 10.21 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M13.9 10.21 L17.37 8.67 A2.6 2.6 -24 0 1 20.81 9.98 L22.35 13.45 A2.6 2.6 -24 0 1 21.03 16.89 L17.56 18.43 A2.6 2.6 -24 0 1 14.13 17.12 L12.58 13.64 A2.6 2.6 -24 0 1 13.9 10.21 Z" fill="#A9683A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M3 31 H45 L41 43 A2.6 2.6 0 0 1 38.6 44.6 H9.4 A2.6 2.6 0 0 1 7 43 Z"/>
    <path d="M3 31 H45 L41 43 A2.6 2.6 0 0 1 38.6 44.6 H9.4 A2.6 2.6 0 0 1 7 43 Z"/>
    </g>
    <g data-part="keys">
    <path class="gap" d="M6 20 H9.6 A2 2 0 0 1 11.6 22 V30 A2 2 0 0 1 9.6 32 H6 A2 2 0 0 1 4 30 V22 A2 2 0 0 1 6 20 Z"/>
    <path d="M6 20 H9.6 A2 2 0 0 1 11.6 22 V30 A2 2 0 0 1 9.6 32 H6 A2 2 0 0 1 4 30 V22 A2 2 0 0 1 6 20 Z"/>
    <path class="gap" d="M16.6 20 H20.2 A2 2 0 0 1 22.2 22 V30 A2 2 0 0 1 20.2 32 H16.6 A2 2 0 0 1 14.6 30 V22 A2 2 0 0 1 16.6 20 Z"/>
    <path d="M16.6 20 H20.2 A2 2 0 0 1 22.2 22 V30 A2 2 0 0 1 20.2 32 H16.6 A2 2 0 0 1 14.6 30 V22 A2 2 0 0 1 16.6 20 Z"/>
    <path class="gap" d="M27.2 20 H30.8 A2 2 0 0 1 32.8 22 V30 A2 2 0 0 1 30.8 32 H27.2 A2 2 0 0 1 25.2 30 V22 A2 2 0 0 1 27.2 20 Z"/>
    <path d="M27.2 20 H30.8 A2 2 0 0 1 32.8 22 V30 A2 2 0 0 1 30.8 32 H27.2 A2 2 0 0 1 25.2 30 V22 A2 2 0 0 1 27.2 20 Z"/>
    <path class="gap" d="M37.8 20 H41.4 A2 2 0 0 1 43.4 22 V30 A2 2 0 0 1 41.4 32 H37.8 A2 2 0 0 1 35.8 30 V22 A2 2 0 0 1 37.8 20 Z"/>
    <path d="M37.8 20 H41.4 A2 2 0 0 1 43.4 22 V30 A2 2 0 0 1 41.4 32 H37.8 A2 2 0 0 1 35.8 30 V22 A2 2 0 0 1 37.8 20 Z"/>
    </g>
    <g data-part="mallet">
    <path class="gap" d="M20.73 14.64 A1.8 1.8 0 0 1 19.27 11.36 L37.27 3.36 A1.8 1.8 0 0 1 38.73 6.64 Z"/>
    <path d="M20.73 14.64 A1.8 1.8 0 0 1 19.27 11.36 L37.27 3.36 A1.8 1.8 0 0 1 38.73 6.64 Z"/>
    <path class="gap" d="M13.9 10.21 L17.37 8.67 A2.6 2.6 -24 0 1 20.81 9.98 L22.35 13.45 A2.6 2.6 -24 0 1 21.03 16.89 L17.56 18.43 A2.6 2.6 -24 0 1 14.13 17.12 L12.58 13.64 A2.6 2.6 -24 0 1 13.9 10.21 Z"/>
    <path d="M13.9 10.21 L17.37 8.67 A2.6 2.6 -24 0 1 20.81 9.98 L22.35 13.45 A2.6 2.6 -24 0 1 21.03 16.89 L17.56 18.43 A2.6 2.6 -24 0 1 14.13 17.12 L12.58 13.64 A2.6 2.6 -24 0 1 13.9 10.21 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s ac" d="M3 31 H45 L41 43 A2.6 2.6 0 0 1 38.6 44.6 H9.4 A2.6 2.6 0 0 1 7 43 Z"/>
    </g>
    <g data-part="keys">
    <path class="s" d="M6 20 H9.6 A2 2 0 0 1 11.6 22 V30 A2 2 0 0 1 9.6 32 H6 A2 2 0 0 1 4 30 V22 A2 2 0 0 1 6 20 Z"/>
    <path class="s" d="M16.6 20 H20.2 A2 2 0 0 1 22.2 22 V30 A2 2 0 0 1 20.2 32 H16.6 A2 2 0 0 1 14.6 30 V22 A2 2 0 0 1 16.6 20 Z"/>
    <path class="s" d="M27.2 20 H30.8 A2 2 0 0 1 32.8 22 V30 A2 2 0 0 1 30.8 32 H27.2 A2 2 0 0 1 25.2 30 V22 A2 2 0 0 1 27.2 20 Z"/>
    <path class="s" d="M37.8 20 H41.4 A2 2 0 0 1 43.4 22 V30 A2 2 0 0 1 41.4 32 H37.8 A2 2 0 0 1 35.8 30 V22 A2 2 0 0 1 37.8 20 Z"/>
    </g>
    <g data-part="mallet">
    <path class="s ac" d="M20.73 14.64 A1.8 1.8 0 0 1 19.27 11.36 L37.27 3.36 A1.8 1.8 0 0 1 38.73 6.64 Z"/>
    <path class="s ac" d="M13.9 10.21 L17.37 8.67 A2.6 2.6 -24 0 1 20.81 9.98 L22.35 13.45 A2.6 2.6 -24 0 1 21.03 16.89 L17.56 18.43 A2.6 2.6 -24 0 1 14.13 17.12 L12.58 13.64 A2.6 2.6 -24 0 1 13.9 10.21 Z"/>
    </g>`,
  pen: { 0: [59.6, 7.1], 5: "M19.73 13.12 L38.27 4.88" },
  parts: { box: null, keys: null, mallet: null },
  motion: [
    { verb: "ring", part: "mallet", pivot: [38, 5], amp: 10, cycles: 2, tone: "none", sfx: "jingle" },
  ],
};
