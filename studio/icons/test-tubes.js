// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-tubes", label: "Test tubes", group: "Science", story: "Clink in their rack", color: "#FF5C93", accent: "#C98A3A",
  body: "glass", size: 0.4,
  glass: { front: ["tubes"], back: ["rack"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tubes">
    <path class="sh" d="M12 4 H12.6 A4 4 0 0 1 16.6 8 V34 A4 4 0 0 1 12.6 38 H12 A4 4 0 0 1 8 34 V8 A4 4 0 0 1 12 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12 4 H12.6 A4 4 0 0 1 16.6 8 V34 A4 4 0 0 1 12.6 38 H12 A4 4 0 0 1 8 34 V8 A4 4 0 0 1 12 4 Z" fill="#FF5C93"/>
    <path class="sh" d="M23.8 4 H24.4 A4 4 0 0 1 28.4 8 V34 A4 4 0 0 1 24.4 38 H23.8 A4 4 0 0 1 19.8 34 V8 A4 4 0 0 1 23.8 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M23.8 4 H24.4 A4 4 0 0 1 28.4 8 V34 A4 4 0 0 1 24.4 38 H23.8 A4 4 0 0 1 19.8 34 V8 A4 4 0 0 1 23.8 4 Z" fill="#FF5C93"/>
    <path class="sh" d="M35.6 4 H36.2 A4 4 0 0 1 40.2 8 V34 A4 4 0 0 1 36.2 38 H35.6 A4 4 0 0 1 31.6 34 V8 A4 4 0 0 1 35.6 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M35.6 4 H36.2 A4 4 0 0 1 40.2 8 V34 A4 4 0 0 1 36.2 38 H35.6 A4 4 0 0 1 31.6 34 V8 A4 4 0 0 1 35.6 4 Z" fill="#FF5C93"/>
    <path d="M12 20 H12.6 A1.6 1.6 0 0 1 14.2 21.6 V27.4 A1.6 1.6 0 0 1 12.6 29 H12 A1.6 1.6 0 0 1 10.4 27.4 V21.6 A1.6 1.6 0 0 1 12 20 Z" fill="#ffdbe7"/>
    <path d="M23.8 14 H24.4 A1.6 1.6 0 0 1 26 15.6 V27.4 A1.6 1.6 0 0 1 24.4 29 H23.8 A1.6 1.6 0 0 1 22.2 27.4 V15.6 A1.6 1.6 0 0 1 23.8 14 Z" fill="#ffdbe7"/>
    <path d="M35.6 23 H36.2 A1.6 1.6 0 0 1 37.8 24.6 V27.4 A1.6 1.6 0 0 1 36.2 29 H35.6 A1.6 1.6 0 0 1 34 27.4 V24.6 A1.6 1.6 0 0 1 35.6 23 Z" fill="#ffdbe7"/>
    </g>
    <g data-part="rack">
    <path class="sh" d="M7.2 31.6 H40.8 A3.6 3.6 0 0 1 44.4 35.2 V39.6 A3.6 3.6 0 0 1 40.8 43.2 H7.2 A3.6 3.6 0 0 1 3.6 39.6 V35.2 A3.6 3.6 0 0 1 7.2 31.6 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7.2 31.6 H40.8 A3.6 3.6 0 0 1 44.4 35.2 V39.6 A3.6 3.6 0 0 1 40.8 43.2 H7.2 A3.6 3.6 0 0 1 3.6 39.6 V35.2 A3.6 3.6 0 0 1 7.2 31.6 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tubes">
    <path class="gap" d="M12 4 H12.6 A4 4 0 0 1 16.6 8 V34 A4 4 0 0 1 12.6 38 H12 A4 4 0 0 1 8 34 V8 A4 4 0 0 1 12 4 Z"/>
    <path d="M12 4 H12.6 A4 4 0 0 1 16.6 8 V34 A4 4 0 0 1 12.6 38 H12 A4 4 0 0 1 8 34 V8 A4 4 0 0 1 12 4 Z"/>
    <path class="gap" d="M23.8 4 H24.4 A4 4 0 0 1 28.4 8 V34 A4 4 0 0 1 24.4 38 H23.8 A4 4 0 0 1 19.8 34 V8 A4 4 0 0 1 23.8 4 Z"/>
    <path d="M23.8 4 H24.4 A4 4 0 0 1 28.4 8 V34 A4 4 0 0 1 24.4 38 H23.8 A4 4 0 0 1 19.8 34 V8 A4 4 0 0 1 23.8 4 Z"/>
    <path class="gap" d="M35.6 4 H36.2 A4 4 0 0 1 40.2 8 V34 A4 4 0 0 1 36.2 38 H35.6 A4 4 0 0 1 31.6 34 V8 A4 4 0 0 1 35.6 4 Z"/>
    <path d="M35.6 4 H36.2 A4 4 0 0 1 40.2 8 V34 A4 4 0 0 1 36.2 38 H35.6 A4 4 0 0 1 31.6 34 V8 A4 4 0 0 1 35.6 4 Z"/>
    <path class="ko" d="M12 20 H12.6 A1.6 1.6 0 0 1 14.2 21.6 V27.4 A1.6 1.6 0 0 1 12.6 29 H12 A1.6 1.6 0 0 1 10.4 27.4 V21.6 A1.6 1.6 0 0 1 12 20 Z"/>
    <path class="ko" d="M23.8 14 H24.4 A1.6 1.6 0 0 1 26 15.6 V27.4 A1.6 1.6 0 0 1 24.4 29 H23.8 A1.6 1.6 0 0 1 22.2 27.4 V15.6 A1.6 1.6 0 0 1 23.8 14 Z"/>
    <path class="ko" d="M35.6 23 H36.2 A1.6 1.6 0 0 1 37.8 24.6 V27.4 A1.6 1.6 0 0 1 36.2 29 H35.6 A1.6 1.6 0 0 1 34 27.4 V24.6 A1.6 1.6 0 0 1 35.6 23 Z"/>
    </g>
    <g data-part="rack">
    <path class="gap" d="M7.2 31.6 H40.8 A3.6 3.6 0 0 1 44.4 35.2 V39.6 A3.6 3.6 0 0 1 40.8 43.2 H7.2 A3.6 3.6 0 0 1 3.6 39.6 V35.2 A3.6 3.6 0 0 1 7.2 31.6 Z"/>
    <path d="M7.2 31.6 H40.8 A3.6 3.6 0 0 1 44.4 35.2 V39.6 A3.6 3.6 0 0 1 40.8 43.2 H7.2 A3.6 3.6 0 0 1 3.6 39.6 V35.2 A3.6 3.6 0 0 1 7.2 31.6 Z"/>
    </g>`,
  line: `
    <g data-part="tubes">
    <path class="s" d="M12 4 H12.6 A4 4 0 0 1 16.6 8 V34 A4 4 0 0 1 12.6 38 H12 A4 4 0 0 1 8 34 V8 A4 4 0 0 1 12 4 Z"/>
    <path class="s" d="M23.8 4 H24.4 A4 4 0 0 1 28.4 8 V34 A4 4 0 0 1 24.4 38 H23.8 A4 4 0 0 1 19.8 34 V8 A4 4 0 0 1 23.8 4 Z"/>
    <path class="s" d="M35.6 4 H36.2 A4 4 0 0 1 40.2 8 V34 A4 4 0 0 1 36.2 38 H35.6 A4 4 0 0 1 31.6 34 V8 A4 4 0 0 1 35.6 4 Z"/>
    <path class="s lt" d="M12 20 H12.6 A1.6 1.6 0 0 1 14.2 21.6 V27.4 A1.6 1.6 0 0 1 12.6 29 H12 A1.6 1.6 0 0 1 10.4 27.4 V21.6 A1.6 1.6 0 0 1 12 20 Z"/>
    <path class="s lt" d="M23.8 14 H24.4 A1.6 1.6 0 0 1 26 15.6 V27.4 A1.6 1.6 0 0 1 24.4 29 H23.8 A1.6 1.6 0 0 1 22.2 27.4 V15.6 A1.6 1.6 0 0 1 23.8 14 Z"/>
    <path class="s lt" d="M35.6 23 H36.2 A1.6 1.6 0 0 1 37.8 24.6 V27.4 A1.6 1.6 0 0 1 36.2 29 H35.6 A1.6 1.6 0 0 1 34 27.4 V24.6 A1.6 1.6 0 0 1 35.6 23 Z"/>
    </g>
    <g data-part="rack">
    <path class="s ac" d="M7.2 31.6 H40.8 A3.6 3.6 0 0 1 44.4 35.2 V39.6 A3.6 3.6 0 0 1 40.8 43.2 H7.2 A3.6 3.6 0 0 1 3.6 39.6 V35.2 A3.6 3.6 0 0 1 7.2 31.6 Z"/>
    </g>`,
  pen: { 0: [66.2, 6.2], 6: [51.2, 6.9] },
  parts: { tubes: null, rack: null },
  motion: [
    { verb: "ring", part: "tubes", pivot: [24, 40], style: "rattle", amp: 2.4, cycles: 3, tone: "none", sfx: "clink" },
  ],
};
