// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "unicorn", label: "Unicorn", group: "Tales & fantasy", story: "A magic shimmer", color: "#FF5C93", accent: "#FFBE2E",
  body: "creature", size: 3,
  glass: { front: ["head"], back: ["mane", "horn"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="horn">
    <path class="sh" d="M20 13 L11 2.6 L25 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20 13 L11 2.6 L25 9 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="mane">
    <path class="sh" d="M25 5 C36 4 44 12 44 24 C44 32 43 38 44 44.4 H34 L30 15 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25 5 C36 4 44 12 44 24 C44 32 43 38 44 44.4 H34 L30 15 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M20 12 L26 5 L29 11 C36 16 38 24 36 32 L38 44.4 H20 C20 38 23 36 23 32 L14 35 A5.6 5.6 0 0 1 6 29 C6 25 11 22 13 18 C14.6 15 17 13 20 12 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M20 12 L26 5 L29 11 C36 16 38 24 36 32 L38 44.4 H20 C20 38 23 36 23 32 L14 35 A5.6 5.6 0 0 1 6 29 C6 25 11 22 13 18 C14.6 15 17 13 20 12 Z" fill="#FF5C93"/>
    <circle cx="20.4" cy="19.6" r="2" fill="#c14979"/>
    <circle cx="10.4" cy="29" r="1.4" fill="#c14979"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="horn">
    <path class="gap" d="M20 13 L11 2.6 L25 9 Z"/>
    <path d="M20 13 L11 2.6 L25 9 Z"/>
    </g>
    <g data-part="mane">
    <path class="gap" d="M25 5 C36 4 44 12 44 24 C44 32 43 38 44 44.4 H34 L30 15 Z"/>
    <path d="M25 5 C36 4 44 12 44 24 C44 32 43 38 44 44.4 H34 L30 15 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M20 12 L26 5 L29 11 C36 16 38 24 36 32 L38 44.4 H20 C20 38 23 36 23 32 L14 35 A5.6 5.6 0 0 1 6 29 C6 25 11 22 13 18 C14.6 15 17 13 20 12 Z"/>
    <path d="M20 12 L26 5 L29 11 C36 16 38 24 36 32 L38 44.4 H20 C20 38 23 36 23 32 L14 35 A5.6 5.6 0 0 1 6 29 C6 25 11 22 13 18 C14.6 15 17 13 20 12 Z"/>
    <circle class="ko" cx="20.4" cy="19.6" r="2"/>
    <circle class="ko" cx="10.4" cy="29" r="1.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="horn">
    <path class="s ac" d="M20 13 L11 2.6 L25 9 Z"/>
    </g>
    <g data-part="mane">
    <path class="s ac" d="M25 5 C36 4 44 12 44 24 C44 32 43 38 44 44.4 H34 L30 15 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M20 12 L26 5 L29 11 C36 16 38 24 36 32 L38 44.4 H20 C20 38 23 36 23 32 L14 35 A5.6 5.6 0 0 1 6 29 C6 25 11 22 13 18 C14.6 15 17 13 20 12 Z"/>
    <circle class="dot" cx="20.4" cy="19.6" r="1.7"/>
    <circle class="dot" cx="10.4" cy="29" r="1.3"/>
    </g>
    </g>`,
  pen: { 2: [25.4, 7.4] },
  parts: { all: null, horn: "all", mane: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [28, 44], amp: 8, cycles: 2, tone: "none", sfx: "sparkle" },
  ],
};
