const C = { base: "#FF5A5F", shade: "#D63C43", light: "#FFF3DC", flight: "#2EBD6B", flightShade: "#1E9652", metal: "#8A93A6" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A dartboard up-left with a dart stuck in the bullseye, thrown from the bottom right.
// The dart is drawn along +x from its tip, then turned 45 degrees into place.
const BX = 20, BY = 20;
const BOARD = disc(BX, BY, 16), RING = disc(BX, BY, 10.5), BULL = disc(BX, BY, 4.5);
const BARREL = "M6 -2.1 H14.4 A2.1 2.1 0 0 1 14.4 2.1 H6 A2.1 2.1 0 0 1 6 -2.1 Z";
const FLIGHT = "M18 0 L23.4 -6 H27.6 L24.8 0 L27.6 6 H23.4 Z";
const place = `transform="translate(${BX} ${BY}) rotate(45)"`;
export default {
  name: "darts", label: "Darts", group: "Games & toys", story: "Dart flies in, thunks, quivers", color: C.base, accent: C.flight,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${disc(BX, BY + 1.6, 16)}" fill="${C.shade}" class="sh"/><path d="${BOARD}" fill="${C.base}"/>
  <path d="${RING}" fill="${C.light}"/><path d="${BULL}" fill="${C.base}"/>
  <path class="dt" d="M${BX} ${BY - 15} V${BY - 11} M${BX} ${BY + 11} V${BY + 15} M${BX - 15} ${BY} H${BX - 11} M${BX + 11} ${BY} H${BX + 15}" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="dart"><g data-part="quiver"><g ${place}>
    <path d="M0 0 H6" stroke="${C.metal}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${BARREL}" fill="#5B6478"/><path d="M15 0 H21" stroke="${C.metal}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${FLIGHT}" fill="${C.flight}"/></g></g></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><path class="ko" d="${RING}"/><path d="${BULL}"/>
  <g data-part="dart"><g data-part="quiver"><g ${place}><path class="gap" d="M0 -0.9 H21 V0.9 H0 Z ${BARREL} ${FLIGHT}"/>
    <path d="M0 -0.9 H21 V0.9 H0 Z"/><path d="${BARREL}"/><path d="${FLIGHT}"/></g></g></g>`,
  line: `
  <path class="s" d="${BOARD}"/><path class="s lt" d="${RING}"/><path class="s" d="${BULL}"/>
  <g data-part="dart"><g data-part="quiver"><g ${place}><path d="M0.5 0 H6 M15 0 H19"/><path class="s ac" d="${BARREL}"/><path class="s ac" d="${FLIGHT}"/></g></g></g>`,
  parts: { dart: null, quiver: "dart" },
  // The dart pulls back along its line and flies in (spring overshoot = it sinks in), then quivers about its tip.
  motion: [
    { verb: "slide", part: "dart", by: [9, 9], material: "none", hold: 60, sfx: "swoosh" },
    { verb: "ring", part: "quiver", pivot: [BX, BY], style: "swing", amp: 5, cycles: 3, tone: "none", sfx: "crack", delay: 480 },
  ],
  pen: { 0: [56.6, 7], 4: "M15.2 0 L5.2 0" },
};
