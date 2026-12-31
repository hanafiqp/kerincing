// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "thread-spool", label: "Thread spool", group: "Wear & sew", story: "Unwinds a little", color: "#FF5C93", accent: "#C98A3A",
  body: "wood", size: 0.1,
  glass: { front: ["thread"], back: ["spool"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="spool">
    <path class="sh" d="M11.6 4 H32.4 A2.6 2.6 0 0 1 35 6.6 V8.4 A2.6 2.6 0 0 1 32.4 11 H11.6 A2.6 2.6 0 0 1 9 8.4 V6.6 A2.6 2.6 0 0 1 11.6 4 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M11.6 4 H32.4 A2.6 2.6 0 0 1 35 6.6 V8.4 A2.6 2.6 0 0 1 32.4 11 H11.6 A2.6 2.6 0 0 1 9 8.4 V6.6 A2.6 2.6 0 0 1 11.6 4 Z" fill="#C98A3A"/>
    <path class="sh" d="M11.6 37 H32.4 A2.6 2.6 0 0 1 35 39.6 V41.4 A2.6 2.6 0 0 1 32.4 44 H11.6 A2.6 2.6 0 0 1 9 41.4 V39.6 A2.6 2.6 0 0 1 11.6 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M11.6 37 H32.4 A2.6 2.6 0 0 1 35 39.6 V41.4 A2.6 2.6 0 0 1 32.4 44 H11.6 A2.6 2.6 0 0 1 9 41.4 V39.6 A2.6 2.6 0 0 1 11.6 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="thread">
    <path class="sh" d="M12 11 H32 V37 H12 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 11 H32 V37 H12 Z" fill="#FF5C93"/>
    <path class="sh" d="M31 31.1 Q31 32.5 32.4 32.5 L35.36 32.5 Q39.36 32.5 39 36.48 L38.63 40.47 Q38.51 41.86 39.9 41.99 L40.1 42.01 Q41.49 42.14 41.62 40.74 L42.28 33.48 Q42.64 29.5 38.64 29.5 L32.4 29.5 Q31 29.5 31 30.9 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M31 31.1 Q31 32.5 32.4 32.5 L35.36 32.5 Q39.36 32.5 39 36.48 L38.63 40.47 Q38.51 41.86 39.9 41.99 L40.1 42.01 Q41.49 42.14 41.62 40.74 L42.28 33.48 Q42.64 29.5 38.64 29.5 L32.4 29.5 Q31 29.5 31 30.9 Z" fill="#FF5C93"/>
    <path d="M13 18 L31 16 M13 25 L31 23 M13 32 L31 30" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="spool">
    <path class="gap" d="M11.6 4 H32.4 A2.6 2.6 0 0 1 35 6.6 V8.4 A2.6 2.6 0 0 1 32.4 11 H11.6 A2.6 2.6 0 0 1 9 8.4 V6.6 A2.6 2.6 0 0 1 11.6 4 Z"/>
    <path d="M11.6 4 H32.4 A2.6 2.6 0 0 1 35 6.6 V8.4 A2.6 2.6 0 0 1 32.4 11 H11.6 A2.6 2.6 0 0 1 9 8.4 V6.6 A2.6 2.6 0 0 1 11.6 4 Z"/>
    <path class="gap" d="M11.6 37 H32.4 A2.6 2.6 0 0 1 35 39.6 V41.4 A2.6 2.6 0 0 1 32.4 44 H11.6 A2.6 2.6 0 0 1 9 41.4 V39.6 A2.6 2.6 0 0 1 11.6 37 Z"/>
    <path d="M11.6 37 H32.4 A2.6 2.6 0 0 1 35 39.6 V41.4 A2.6 2.6 0 0 1 32.4 44 H11.6 A2.6 2.6 0 0 1 9 41.4 V39.6 A2.6 2.6 0 0 1 11.6 37 Z"/>
    </g>
    <g data-part="thread">
    <path class="gap" d="M12 11 H32 V37 H12 Z"/>
    <path d="M12 11 H32 V37 H12 Z"/>
    <path class="gap" d="M31 31.1 Q31 32.5 32.4 32.5 L35.36 32.5 Q39.36 32.5 39 36.48 L38.63 40.47 Q38.51 41.86 39.9 41.99 L40.1 42.01 Q41.49 42.14 41.62 40.74 L42.28 33.48 Q42.64 29.5 38.64 29.5 L32.4 29.5 Q31 29.5 31 30.9 Z"/>
    <path d="M31 31.1 Q31 32.5 32.4 32.5 L35.36 32.5 Q39.36 32.5 39 36.48 L38.63 40.47 Q38.51 41.86 39.9 41.99 L40.1 42.01 Q41.49 42.14 41.62 40.74 L42.28 33.48 Q42.64 29.5 38.64 29.5 L32.4 29.5 Q31 29.5 31 30.9 Z"/>
    <path class="ko" d="M13.01 18.1 Q13.16 19.4 14.45 19.25 L29.86 17.54 Q31.16 17.4 31.01 16.1 L30.99 15.9 Q30.84 14.6 29.55 14.75 L14.14 16.46 Q12.84 16.6 12.99 17.9 Z"/>
    <path class="ko" d="M13.01 25.1 Q13.16 26.4 14.45 26.25 L29.86 24.54 Q31.16 24.4 31.01 23.1 L30.99 22.9 Q30.84 21.6 29.55 21.75 L14.14 23.46 Q12.84 23.6 12.99 24.9 Z"/>
    <path class="ko" d="M13.01 32.1 Q13.16 33.4 14.45 33.25 L29.86 31.54 Q31.16 31.4 31.01 30.1 L30.99 29.9 Q30.84 28.6 29.55 28.75 L14.14 30.46 Q12.84 30.6 12.99 31.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="spool">
    <path class="s ac" d="M11.6 4 H32.4 A2.6 2.6 0 0 1 35 6.6 V8.4 A2.6 2.6 0 0 1 32.4 11 H11.6 A2.6 2.6 0 0 1 9 8.4 V6.6 A2.6 2.6 0 0 1 11.6 4 Z"/>
    <path class="s ac" d="M11.6 37 H32.4 A2.6 2.6 0 0 1 35 39.6 V41.4 A2.6 2.6 0 0 1 32.4 44 H11.6 A2.6 2.6 0 0 1 9 41.4 V39.6 A2.6 2.6 0 0 1 11.6 37 Z"/>
    </g>
    <g data-part="thread">
    <path class="s" d="M12 11 H32 V37 H12 Z"/>
    <path class="s" d="M31 31.1 Q31 32.5 32.4 32.5 L35.36 32.5 Q39.36 32.5 39 36.48 L38.63 40.47 Q38.51 41.86 39.9 41.99 L40.1 42.01 Q41.49 42.14 41.62 40.74 L42.28 33.48 Q42.64 29.5 38.64 29.5 L32.4 29.5 Q31 29.5 31 30.9 Z"/>
    <path d="M13 18 L31 16 M13 25 L31 23 M13 32 L31 30"/>
    </g>
    </g>`,
  pen: { 0: "M10.3 7.5 L33.7 7.5", 1: "M10.3 40.5 L33.7 40.5", 2: [11.6, 6.6], 3: "M31 31 L36 31 Q41 31 40.55 35.98 L40 42" },
  parts: { all: null, spool: "all", thread: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [22, 44], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "tie" },
  ],
};
