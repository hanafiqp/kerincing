const C = { base: "#E0457B", shade: "#B82A5C", light: "#FFD9E6" };
// A fat capital B as one shape (no text), its two counters cut as cream windows.
const B = "M13 6 H27 C34 6 38 9.6 38 15 C38 18.4 36.4 20.8 33.6 22.2 C37.6 23.6 40 27 40 31.4 C40 37.8 35.2 42 27.6 42 H13 A4 4 0 0 1 9 38 V10 A4 4 0 0 1 13 6 Z";
const UP = "M18 13 H25.4 A3.3 3.3 0 0 1 25.4 19.6 H18 Z";
const LO = "M18 26.6 H27 A4.1 4.1 0 0 1 27 34.8 H18 Z";
export default {
  name: "text-bold", label: "Bold", group: "Text format", story: "The B swells bold with a thump", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter"><path class="sh" d="${B}" fill="${C.shade}" transform="translate(0 2)"/><path d="${B}" fill="${C.base}"/>
    <path d="${UP}" fill="${C.light}"/><path d="${LO}" fill="${C.light}"/>
    <rect class="hl" x="11.5" y="11" width="1.8" height="10" rx=".9" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${B}"/><path class="ko" d="${UP}"/><path class="ko" d="${LO}"/></g>`,
  line: `
  <g data-part="letter"><path class="s" d="${B}"/><path class="s lt" d="${UP}"/><path class="s lt" d="${LO}"/></g>`,
  parts: { letter: null },
  // Swells from its baseline, like ink spreading as the weight goes up.
  motion: [{ verb: "pop", part: "letter", scale: 1.2, origin: "50% 100%", tone: "beat", sfx: "stamp" }],
  pen: { 0: [24.8, 7.4] },
};
