// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "potato", label: "Potato", group: "Fruits & vegetables", story: "Grows a sprout", color: "#C99A62",
  body: "food", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="potato">
    <path class="sh" d="M12 10 C20 3.6 32 7 38 13.4 C45 21 46 31 39.4 37.6 C32 44.6 18 43 10 36 C2.6 29.4 4 16.4 12 10 Z" fill="#997755" transform="translate(0 1.6)"/>
    <path d="M12 10 C20 3.6 32 7 38 13.4 C45 21 46 31 39.4 37.6 C32 44.6 18 43 10 36 C2.6 29.4 4 16.4 12 10 Z" fill="#C99A62"/>
    <circle cx="16" cy="19" r="2.2" fill="#997755"/>
    <circle cx="29.4" cy="17" r="2" fill="#997755"/>
    <circle cx="33" cy="28.4" r="2.4" fill="#997755"/>
    <circle cx="20" cy="31.4" r="2.2" fill="#997755"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="potato">
    <path class="gap" d="M12 10 C20 3.6 32 7 38 13.4 C45 21 46 31 39.4 37.6 C32 44.6 18 43 10 36 C2.6 29.4 4 16.4 12 10 Z"/>
    <path d="M12 10 C20 3.6 32 7 38 13.4 C45 21 46 31 39.4 37.6 C32 44.6 18 43 10 36 C2.6 29.4 4 16.4 12 10 Z"/>
    <circle class="ko" cx="16" cy="19" r="2.2"/>
    <circle class="ko" cx="29.4" cy="17" r="2"/>
    <circle class="ko" cx="33" cy="28.4" r="2.4"/>
    <circle class="ko" cx="20" cy="31.4" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="potato">
    <path class="s" d="M12 10 C20 3.6 32 7 38 13.4 C45 21 46 31 39.4 37.6 C32 44.6 18 43 10 36 C2.6 29.4 4 16.4 12 10 Z"/>
    <circle class="dot" cx="16" cy="19" r="1.87"/>
    <circle class="dot" cx="29.4" cy="17" r="1.7"/>
    <circle class="dot" cx="33" cy="28.4" r="2.04"/>
    <circle class="dot" cx="20" cy="31.4" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { all: null, potato: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
