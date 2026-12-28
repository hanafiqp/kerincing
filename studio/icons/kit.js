// Drawing helpers shared by verb icons: same depth, gloss and waves everywhere.
export const solid = (d, c, dy = 2) =>
  `<path class="sh" d="${d}" fill="${c.shade}" transform="translate(0 ${dy})"/><path d="${d}" fill="${c.base}"/>`;
export const gloss = (x, y, w) => `<rect class="hl" x="${x}" y="${y}" width="${w}" height="1.6" rx=".8" fill="#fff" opacity=".35"/>`;
export const waves = (color, d = 0) => `
  <g data-part="waveL" opacity="0" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round">
    <path d="M9 ${17 + d} A9 9 0 0 0 5.5 ${24.5 + d}"/><path d="M5.5 ${12 + d} A14 14 0 0 0 1.8 ${21.5 + d}"/>
  </g>
  <g data-part="waveR" opacity="0" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round">
    <path d="M39 ${17 + d} A9 9 0 0 1 42.5 ${24.5 + d}"/><path d="M42.5 ${12 + d} A14 14 0 0 1 46.2 ${21.5 + d}"/>
  </g>`;
