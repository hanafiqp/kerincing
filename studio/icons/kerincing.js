// The ankle bells of Javanese dancers (kerincing, gongseng), and the mark of the set:
// a strap closed in a ring, with round slit bells hanging along its front.
const C = { base: "#F2A922", shade: "#C57A0C", strap: "#C8323A", strapShade: "#8F1F28" };
const BELLS = [["a", 9.2, 21.6, 5.2], ["b", 14.8, 31.8, 5.2], ["c", 24, 36.4, 5.4], ["d", 33.2, 31.8, 5.2], ["e", 38.8, 21.6, 5.2]];
const BACK = "M7 14.5 C7 9.5 14.5 6 24 6 C33.5 6 41 9.5 41 14.5";
const FRONT = "M7 14.5 C7 21.5 14.5 26 24 26 C33.5 26 41 21.5 41 14.5";
// The strap as one flat ring, for the one-color and line drawings.
const RING = "M24 4 C13 4 4 8.4 4 14.8 C4 24 13.5 29.5 24 29.5 C34.5 29.5 44 24 44 14.8 C44 8.4 35 4 24 4 Z M24 9 C32.5 9 38.8 11.8 38.8 14.8 C38.8 19.2 32.5 22 24 22 C15.5 22 9.2 19.2 9.2 14.8 C9.2 11.8 15.5 9 24 9 Z";
const each = (draw) => BELLS.map(([p, x, y, r]) => `<g data-part="${p}">${draw(x, y, r)}</g>`).join("");
const slit = (x, y, r) => `M${x - r * 0.5} ${y + 1} H${x + r * 0.5}`;
export default {
  name: "kerincing", label: "Kerincing", group: "Indonesia", story: "Ankle bells shake and jingle", color: C.base, accent: C.strap,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="none" stroke="${C.strapShade}" stroke-width="4" stroke-linecap="round"/>
  <path d="${FRONT}" fill="none" stroke="${C.strap}" stroke-width="5" stroke-linecap="round"/>
  ${each((x, y, r) => `<circle class="sh" cx="${x}" cy="${y + 1.2}" r="${r}" fill="${C.shade}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.base}"/><path class="dt" d="${slit(x, y, r)} M${x} ${y + 1} V${y + r * 0.62}" fill="none" stroke="#6E3F06" stroke-width="1.3" stroke-linecap="round"/><circle class="hl" cx="${x - r * 0.36}" cy="${y - r * 0.42}" r="${r * 0.2}" fill="#fff" opacity=".75"/>`)}
</svg>`,
  glyph: `<path fill-rule="evenodd" d="${RING}"/>${each((x, y, r) => `<circle class="gap" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r}"/><rect class="ko dt" x="${x - r * 0.6}" y="${y}" width="${r * 1.2}" height="1.4" rx=".7"/>`)}`,
  line: `<path class="s ac" fill-rule="evenodd" d="${RING}"/>${each((x, y, r) => `<circle class="s" cx="${x}" cy="${y}" r="${r}"/><path class="dt" d="M${x - 1.5} ${y + 0.8} H${x + 1.5}"/>`)}`,
  parts: { a: null, b: null, c: null, d: null, e: null },
  // Each bell swings from where it meets the strap, a moment after its neighbour.
  motion: BELLS.map(([part, x, y, r], i) => ({ verb: "ring", part, pivot: [x, y - r], amp: 26, cycles: 2, delay: i * 45, sfx: i ? "none" : "jingle" })),
  pen: {},
};
