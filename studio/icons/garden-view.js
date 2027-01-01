// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garden-view", label: "Garden view", group: "Beds & views", story: "The roses are out", color: "#7CCB92", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["bloom"], back: ["frame", "scene", "sill"], top: ["green"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z" fill="#C98A3A"/>
    </g>
    <g data-part="scene">
    <path class="sh" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#609b79" transform="translate(0 1.6)"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z" fill="#7CCB92"/>
    </g>
    <g data-part="bloom">
    <path class="sh" d="M12.6 19 A5.4 5.4 0 1 0 23.4 19 A5.4 5.4 0 1 0 12.6 19 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12.6 19 A5.4 5.4 0 1 0 23.4 19 A5.4 5.4 0 1 0 12.6 19 Z" fill="#FF5C93"/>
    <path class="sh" d="M24.6 17 A5.4 5.4 0 1 0 35.4 17 A5.4 5.4 0 1 0 24.6 17 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24.6 17 A5.4 5.4 0 1 0 35.4 17 A5.4 5.4 0 1 0 24.6 17 Z" fill="#FF5C93"/>
    <circle cx="18" cy="19" r="1.8" fill="#FFBE2E"/>
    <circle cx="30" cy="17" r="1.8" fill="#FFBE2E"/>
    </g>
    <g data-part="green">
    <path class="sh" d="M16.5 25 A1.5 1.5 0 0 1 19.5 25 L19.5 33 A1.5 1.5 0 0 1 16.5 33 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M16.5 25 A1.5 1.5 0 0 1 19.5 25 L19.5 33 A1.5 1.5 0 0 1 16.5 33 Z" fill="#2FC274"/>
    <path class="sh" d="M28.5 23 A1.5 1.5 0 0 1 31.5 23 L31.5 33 A1.5 1.5 0 0 1 28.5 33 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28.5 23 A1.5 1.5 0 0 1 31.5 23 L31.5 33 A1.5 1.5 0 0 1 28.5 33 Z" fill="#2FC274"/>
    <path class="sh" d="M18.63 31.25 A1.4 1.4 0 0 1 17.37 28.75 L23.37 25.75 A1.4 1.4 0 0 1 24.63 28.25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18.63 31.25 A1.4 1.4 0 0 1 17.37 28.75 L23.37 25.75 A1.4 1.4 0 0 1 24.63 28.25 Z" fill="#2FC274"/>
    </g>
    <g data-part="sill">
    <path class="sh" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    <path d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    <g data-part="scene">
    <path class="gap" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    <path d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="bloom">
    <path class="gap" d="M12.6 19 A5.4 5.4 0 1 0 23.4 19 A5.4 5.4 0 1 0 12.6 19 Z"/>
    <path d="M12.6 19 A5.4 5.4 0 1 0 23.4 19 A5.4 5.4 0 1 0 12.6 19 Z"/>
    <path class="gap" d="M24.6 17 A5.4 5.4 0 1 0 35.4 17 A5.4 5.4 0 1 0 24.6 17 Z"/>
    <path d="M24.6 17 A5.4 5.4 0 1 0 35.4 17 A5.4 5.4 0 1 0 24.6 17 Z"/>
    <circle class="ko" cx="18" cy="19" r="1.8"/>
    <circle class="ko" cx="30" cy="17" r="1.8"/>
    </g>
    <g data-part="green">
    <path class="gap" d="M16.5 25 A1.5 1.5 0 0 1 19.5 25 L19.5 33 A1.5 1.5 0 0 1 16.5 33 Z"/>
    <path d="M16.5 25 A1.5 1.5 0 0 1 19.5 25 L19.5 33 A1.5 1.5 0 0 1 16.5 33 Z"/>
    <path class="gap" d="M28.5 23 A1.5 1.5 0 0 1 31.5 23 L31.5 33 A1.5 1.5 0 0 1 28.5 33 Z"/>
    <path d="M28.5 23 A1.5 1.5 0 0 1 31.5 23 L31.5 33 A1.5 1.5 0 0 1 28.5 33 Z"/>
    <path class="gap" d="M18.63 31.25 A1.4 1.4 0 0 1 17.37 28.75 L23.37 25.75 A1.4 1.4 0 0 1 24.63 28.25 Z"/>
    <path d="M18.63 31.25 A1.4 1.4 0 0 1 17.37 28.75 L23.37 25.75 A1.4 1.4 0 0 1 24.63 28.25 Z"/>
    </g>
    <g data-part="sill">
    <path class="gap" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    <path d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M8 3 H40 A5 5 0 0 1 45 8 V34 A5 5 0 0 1 40 39 H8 A5 5 0 0 1 3 34 V8 A5 5 0 0 1 8 3 Z"/>
    </g>
    <g data-part="scene">
    <path class="s" d="M10.4 8 H37.6 A2.4 2.4 0 0 1 40 10.4 V31.6 A2.4 2.4 0 0 1 37.6 34 H10.4 A2.4 2.4 0 0 1 8 31.6 V10.4 A2.4 2.4 0 0 1 10.4 8 Z"/>
    </g>
    <g data-part="bloom">
    <path class="s ac" d="M12.6 19 A5.4 5.4 0 1 0 23.4 19 A5.4 5.4 0 1 0 12.6 19 Z"/>
    <path class="s ac" d="M24.6 17 A5.4 5.4 0 1 0 35.4 17 A5.4 5.4 0 1 0 24.6 17 Z"/>
    <circle class="dot" cx="18" cy="19" r="1.53"/>
    <circle class="dot" cx="30" cy="17" r="1.53"/>
    </g>
    <g data-part="green">
    <path class="s ac" d="M16.5 25 A1.5 1.5 0 0 1 19.5 25 L19.5 33 A1.5 1.5 0 0 1 16.5 33 Z"/>
    <path class="s ac" d="M28.5 23 A1.5 1.5 0 0 1 31.5 23 L31.5 33 A1.5 1.5 0 0 1 28.5 33 Z"/>
    <path class="s ac" d="M18.63 31.25 A1.4 1.4 0 0 1 17.37 28.75 L23.37 25.75 A1.4 1.4 0 0 1 24.63 28.25 Z"/>
    </g>
    <g data-part="sill">
    <path class="s ac" d="M5 45.3 A2.3 2.3 0 0 1 5 40.7 L43 40.7 A2.3 2.3 0 0 1 43 45.3 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 6: "M18 25 L18 33", 7: "M30 23 L30 33", 8: "M18 30 L24 27", 9: "M4.2 43 L43.8 43" },
  parts: { frame: null, scene: null, bloom: null, green: null, sill: null },
  motion: [
    { verb: "slide", part: "bloom", by: [0, -2], hold: 50, sfx: "rustle" },
  ],
};
