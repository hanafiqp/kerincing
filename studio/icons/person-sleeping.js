// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "person-sleeping", label: "Person sleeping", group: "People", story: "Sleeps soundly", color: "#4A90FF", accent: "#C98A3A",
  body: "cloth", size: 1.4,
  glass: { front: ["cover"], back: ["bed", "head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bed">
    <path class="sh" d="M5.8 14 H6.4 A2.4 2.4 0 0 1 8.8 16.4 V41.6 A2.4 2.4 0 0 1 6.4 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V16.4 A2.4 2.4 0 0 1 5.8 14 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.8 14 H6.4 A2.4 2.4 0 0 1 8.8 16.4 V41.6 A2.4 2.4 0 0 1 6.4 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V16.4 A2.4 2.4 0 0 1 5.8 14 Z" fill="#C98A3A"/>
    <path class="sh" d="M41.8 26 H42.4 A2.4 2.4 0 0 1 44.8 28.4 V41.6 A2.4 2.4 0 0 1 42.4 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V28.4 A2.4 2.4 0 0 1 41.8 26 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M41.8 26 H42.4 A2.4 2.4 0 0 1 44.8 28.4 V41.6 A2.4 2.4 0 0 1 42.4 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V28.4 A2.4 2.4 0 0 1 41.8 26 Z" fill="#C98A3A"/>
    <path class="sh" d="M7 32.6 H41 A2 2 0 0 1 43 34.6 V37.2 A2 2 0 0 1 41 39.2 H7 A2 2 0 0 1 5 37.2 V34.6 A2 2 0 0 1 7 32.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7 32.6 H41 A2 2 0 0 1 43 34.6 V37.2 A2 2 0 0 1 41 39.2 H7 A2 2 0 0 1 5 37.2 V34.6 A2 2 0 0 1 7 32.6 Z" fill="#C98A3A"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M10.4 25.6 A5.6 5.6 0 1 0 21.6 25.6 A5.6 5.6 0 1 0 10.4 25.6 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M10.4 25.6 A5.6 5.6 0 1 0 21.6 25.6 A5.6 5.6 0 1 0 10.4 25.6 Z" fill="#FFB067"/>
    </g>
    <g data-part="cover">
    <path class="sh" d="M22.4 20.6 C32 19.4 41.4 21.6 41.4 27 V32.4 H20 V23 A2.4 2.4 0 0 1 22.4 20.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M22.4 20.6 C32 19.4 41.4 21.6 41.4 27 V32.4 H20 V23 A2.4 2.4 0 0 1 22.4 20.6 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bed">
    <path class="gap" d="M5.8 14 H6.4 A2.4 2.4 0 0 1 8.8 16.4 V41.6 A2.4 2.4 0 0 1 6.4 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V16.4 A2.4 2.4 0 0 1 5.8 14 Z"/>
    <path d="M5.8 14 H6.4 A2.4 2.4 0 0 1 8.8 16.4 V41.6 A2.4 2.4 0 0 1 6.4 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V16.4 A2.4 2.4 0 0 1 5.8 14 Z"/>
    <path class="gap" d="M41.8 26 H42.4 A2.4 2.4 0 0 1 44.8 28.4 V41.6 A2.4 2.4 0 0 1 42.4 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V28.4 A2.4 2.4 0 0 1 41.8 26 Z"/>
    <path d="M41.8 26 H42.4 A2.4 2.4 0 0 1 44.8 28.4 V41.6 A2.4 2.4 0 0 1 42.4 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V28.4 A2.4 2.4 0 0 1 41.8 26 Z"/>
    <path class="gap" d="M7 32.6 H41 A2 2 0 0 1 43 34.6 V37.2 A2 2 0 0 1 41 39.2 H7 A2 2 0 0 1 5 37.2 V34.6 A2 2 0 0 1 7 32.6 Z"/>
    <path d="M7 32.6 H41 A2 2 0 0 1 43 34.6 V37.2 A2 2 0 0 1 41 39.2 H7 A2 2 0 0 1 5 37.2 V34.6 A2 2 0 0 1 7 32.6 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M10.4 25.6 A5.6 5.6 0 1 0 21.6 25.6 A5.6 5.6 0 1 0 10.4 25.6 Z"/>
    <path d="M10.4 25.6 A5.6 5.6 0 1 0 21.6 25.6 A5.6 5.6 0 1 0 10.4 25.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="gap" d="M22.4 20.6 C32 19.4 41.4 21.6 41.4 27 V32.4 H20 V23 A2.4 2.4 0 0 1 22.4 20.6 Z"/>
    <path d="M22.4 20.6 C32 19.4 41.4 21.6 41.4 27 V32.4 H20 V23 A2.4 2.4 0 0 1 22.4 20.6 Z"/>
    </g>`,
  line: `
    <g data-part="bed">
    <path class="s ac" d="M5.8 14 H6.4 A2.4 2.4 0 0 1 8.8 16.4 V41.6 A2.4 2.4 0 0 1 6.4 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V16.4 A2.4 2.4 0 0 1 5.8 14 Z"/>
    <path class="s ac" d="M41.8 26 H42.4 A2.4 2.4 0 0 1 44.8 28.4 V41.6 A2.4 2.4 0 0 1 42.4 44 H41.8 A2.4 2.4 0 0 1 39.4 41.6 V28.4 A2.4 2.4 0 0 1 41.8 26 Z"/>
    <path class="s ac" d="M7 32.6 H41 A2 2 0 0 1 43 34.6 V37.2 A2 2 0 0 1 41 39.2 H7 A2 2 0 0 1 5 37.2 V34.6 A2 2 0 0 1 7 32.6 Z"/>
    </g>
    <g data-part="head">
    <path class="s ac" d="M10.4 25.6 A5.6 5.6 0 1 0 21.6 25.6 A5.6 5.6 0 1 0 10.4 25.6 Z"/>
    </g>
    <g data-part="cover">
    <path class="s" d="M22.4 20.6 C32 19.4 41.4 21.6 41.4 27 V32.4 H20 V23 A2.4 2.4 0 0 1 22.4 20.6 Z"/>
    </g>`,
  pen: { 0: "M6.1 15.3 L6.1 42.7", 1: "M42.1 27.3 L42.1 42.7", 2: "M6.3 35.9 L41.7 35.9", 4: [8.6, 6.2] },
  parts: { bed: null, head: null, cover: null },
  motion: [
    { verb: "pop", part: "cover", scale: 1.06, sfx: "rasp", duration: 800 },
  ],
};
