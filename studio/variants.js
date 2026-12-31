// Style variants for studio icons.
//
// An icon can carry three hand-drawn layers, all with the same data-parts at
// the same places, so every verb animates every layer:
//   glyph  one-color silhouette with knockout details  -> solid, tonal, glass, dots, sticker, alive
//   line   strokes; closed main shapes have class "s"  -> fun, outline, line, duotone
//   svg    the full-color illustration                 -> color
// A simple icon (icon.simple, "bell-simple") has the same three, all from one bold line drawing; its rules are SIMPLE_CSS.
// The shown layer is swapped in when the style changes. An icon without
// glyph/line falls back to deriving those styles from its color drawing:
//
//   solid    the icon as drawn
//   outline  silhouette and key shapes become lines in the icon color
//   line     strokes of one pen: a check is one line, a circle is a line whose ends do not meet (the icon's `pen`)
//   duotone  light fill + line, in the icon color
//   tonal    one color: the drawing mapped onto shades of the icon color
//   glass    frosted: the main shape is a pale sheet, what is behind it is dark and blurred through it (glass.js)
//   dots     the icon seen through a dot screen
//   sticker  white cut-out edge with a soft shadow
//   alive    cute eyes and cheeks
//
// Conventions icons follow (kit.js does it): depth copies have class "sh",
// gloss strips have class "hl", decoration has class "dt". Line styles drop
// sh and hl. In line styles, thin shapes (straps, text bars, dots) are drawn
// as solid lines in the icon color instead of being outlined, so details stay
// but never turn into double lines. Small sizes (24px and under) drop hl and
// dt, so what is left is the silhouette plus the details that carry meaning. The icon's parts and motion are untouched:
// the drawing is wrapped in <g class="k-v">, and the style is applied to it.

import { GLASS_CSS, cutAt, edgeSlope, glassFilter, sortGlass } from "./glass.js";

const NS = "http://www.w3.org/2000/svg";
export const STYLES = ["fun", "solid", "outline", "line", "duotone", "tonal", "glass", "dots", "sticker", "alive", "color"];
const layerFor = (style) => (style === "color" ? "svg" : ["fun", "outline", "line", "duotone"].includes(style) ? "line" : "glyph");

// The line style: the line drawing with the changes listed in icon.pen put in.
//   pen: { 0: "M12 24 L20 32", 2: [14.5, 6.5], 5: 0 }
//   the number  which shape of the line drawing, counted in the order they are written
//   a path      this stroke, instead of that outline
//   two numbers the outline runs this far, then leaves a gap this long
//   both        [drawn, gap, "path"]: a stroke that closes, with its gap
//   0           the shape is left out
export const SHAPES = "path, circle, rect, ellipse, polygon, polyline, line";
const SHAPE = new RegExp(`<(${SHAPES.replaceAll(", ", "|")})\\b([^>]*?)(/?)>`, "g"), OUTLINE = /\s(?:d|x|y|width|height|rx|ry|cx|cy|r|points|x1|y1|x2|y2|stroke-dasharray)="[^"]*"/g;
export function penned(line, pen = {}) {
  let i = -1;
  return line.replace(SHAPE, (was, tag, attrs, end) => {
    const v = pen[++i];
    if (v == null) return was;
    if (v === 0) return `<${tag}${attrs} display="none"${end}>`;
    const d = Array.isArray(v) ? v[2] : v, gap = Array.isArray(v) ? ` stroke-dasharray="${v[0]} ${v[1]} 999"` : "";
    if (!d) return `<${tag}${attrs.replace(/\sstroke-dasharray="[^"]*"/, "")}${gap}${end}>`;
    // A stroke has no inside to fill, so the classes for that go; the others (dt, liq) stay.
    const kept = attrs.replace(OUTLINE, "").replace(/\sclass="([^"]*)"/, (_, c) => ((c = c.split(/\s+/).filter((k) => !["s", "ac", "a2", "lt"].includes(k)).join(" ")) ? ` class="${c}"` : ""));
    return `<path${kept} d="${d}"${gap}${end}>`;
  });
}

// Line weight in grid units. 2 (1px at 24, 2px at 48), never under 1px on screen. The line style has
// one line where the others have two, so its pen is wider: 2.6. A simple icon is bold: 3.8, almost 2px at 24.
const PENS = { line: 2.6 }, BOLD = { outline: 2.4, fun: 3 };
export const weight = (style, px, simple) => Math.max(simple ? BOLD[style] ?? 3.8 : PENS[style] ?? 2, px > 0 ? 48 / px : 0).toFixed(2);

// In these styles a simple icon takes the color of the text around it, as the interface of an app needs.
const INK = new Set(["line", "solid", "outline", "duotone"]);
export const inkOf = (style, icon, bold) => ((icon.simple || bold) && INK.has(style) ? "currentColor" : icon.color);

// Simple icons. b: a full shape · i: a line · pt: a dot · ko: a hole · gap: room round what lies on another shape
// o: a bolder line, where there is nothing to fill · n: without its edge. In the line drawing: s, ac, lt, liq as everywhere.
const LINE = "svg[data-simple][data-layer=line]", FULL = "svg[data-simple][data-layer=glyph]";
export const SIMPLE_CSS = `
  ${LINE} .k-v .pt { fill: var(--c); stroke: none; }
  ${LINE} .k-v .n { stroke: none; }
  ${LINE}[data-variant=outline] .k-v .s, ${LINE}[data-variant=line] .k-v .s, ${LINE}[data-variant=duotone] .k-v .lt { fill: none; }
  ${LINE}[data-variant=duotone] .k-v .s:not(.lt) { fill: var(--c); fill-opacity: .22; }
  ${LINE}[data-variant=fun] .k-v .pt { fill: var(--k-ink, #1b2340); }
  ${LINE}[data-variant=fun] .k-v .pt.ac { fill: var(--c2, var(--c)); }
  ${FULL} .k-v .b, ${FULL} .k-v .i { stroke: var(--c); stroke-width: var(--k-sw); stroke-linecap: round; stroke-linejoin: round; }
  ${FULL} .k-v .i { fill: none; }
  ${FULL} .k-v .o { stroke-width: calc(var(--k-sw) * 1.26); }
  ${FULL}[data-variant=tonal] .k-v .b:not(.gap) { stroke: color-mix(in srgb, var(--c) 40%, #fff); }
  ${FULL}[data-variant=tonal] .k-v .pt { fill: var(--c); }
  ${FULL} .k-v .ko { stroke: var(--k-ko, #fff); }
  ${FULL}[data-variant=tonal] .k-v .ko { stroke: var(--c); }
  ${FULL} .k-v .gap { stroke: var(--k-ko, #fff); stroke-width: calc(var(--k-sw) * 2.3); }
  ${FULL}[data-variant=tonal] .k-v .gap { fill: var(--k-ko, #fff); }
  ${FULL} .k-v .i.gap, ${FULL}[data-variant=tonal] .k-v .i { fill: none; }
  ${FULL} .k-v .n, ${FULL} .k-v .pt { stroke: none; }
  /* Solid: the shapes are painted black and the holes white, and seeThrough() turns white into nothing. */
  ${FULL}[data-see] .k-v .b, ${FULL}[data-see] .k-v .pt { fill: #000; }
  ${FULL}[data-see] .k-v .b, ${FULL}[data-see] .k-v .i { stroke: #000; }
  ${FULL}[data-see] .k-v .ko, ${FULL}[data-see] .k-v .gap { stroke: #fff; }
  ${FULL}[data-see] .k-v .ko:not(.i), ${FULL}[data-see] .k-v .gap:not(.i) { fill: #fff; }
  ${FULL}[data-see] .k-v .n, ${FULL}[data-see] .k-v .pt { stroke: none; }
  /* bold: the same line and color for an icon that is simple already, so a clock fits next to bell-simple. */
  svg[data-bold][data-layer=line] .k-v [stroke-dasharray$=" 999"] { stroke-dasharray: none; }
  svg[data-bold][data-layer=line] .k-v .s { fill: none; }
  svg[data-bold][data-layer=line][data-variant=duotone] .k-v .s:not(.lt) { fill: var(--c); fill-opacity: .22; }
  svg[data-bold][data-see][data-layer=glyph] .k-v * { fill: #000; }
  svg[data-bold][data-see] .k-v .ko, svg[data-bold][data-see] .k-v .gap, svg[data-bold][data-see][data-layer=glyph] .k-v .lit { fill: #fff; }
  svg[data-bold][data-see] .k-v .gap { stroke: #fff; }
  /* The same for lines: a shape in front is white inside, so it covers what is behind it. The tint of duotone is 22% black. */
  svg[data-bold][data-see][data-layer=line] .k-v * { stroke: #000; }
  svg[data-bold][data-see][data-layer=line] .k-v .s { fill: #fff; }
  svg[data-bold][data-see][data-layer=line][data-variant=duotone] .k-v .s:not(.lt) { fill: #c7c7c7; fill-opacity: 1; }
  svg[data-bold][data-see][data-layer=line] .k-v .dot, svg[data-bold][data-see][data-layer=line] .k-v .lit { fill: #000; stroke: none; }
  ${FULL}[data-glass] .k-v .g-back { stroke: #f00; }
  ${FULL}[data-glass] .k-v .g-front { stroke: #0f0; }
  ${FULL}[data-glass] .k-v .g-top { stroke: #00f; }
  ${FULL}[data-glass] .k-v .i { fill: none; }
  ${FULL}[data-glass] .k-v .n, ${FULL}[data-glass] .k-v .pt { stroke: none; }
`;

// Does the picture need seeThrough()? In solid if it has holes; in the other styles of an app if a shape lies in front of something.
// The lines of a simple icon never lie behind another shape, so that is only for bold.
export const seesThrough = (style, icon, bold) => INK.has(style) && (icon.simple || bold) && (style === "solid" ? /class="(ko|gap)/.test(icon.glyph) : !icon.simple && /<(?!g\b)\w+\b[^>]*>[\s\S]*class="(?:[^"]* )?s[ "]/.test(icon.line));

// Filters for simple icons cover a fixed square. A share of the shape's own box is not enough: the box leaves out
// the width of a line, so the box of a bare line (minus) has no height, and a filter on it shows nothing.
const AROUND = 'x="-24" y="-24" width="96" height="96" filterUnits="userSpaceOnUse"';
export const funMarkup = (simple) => `<filter id="k-fun${simple ? "-simple" : ""}" ${simple ? AROUND : 'x="-10%" y="-10%" width="125%" height="130%"'}><feOffset in="SourceAlpha" dx=".6" dy="1.8" result="o"/><feFlood flood-color="#1b2340"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
export const stickerMarkup = (simple) => `<filter id="k-sticker${simple ? "-simple" : ""}" ${simple ? AROUND : 'x="-25%" y="-25%" width="150%" height="150%"'}><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feDropShadow in="w" dx="0" dy=".8" stdDeviation=".8" flood-color="#000" flood-opacity=".28" result="ws"/><feMerge><feMergeNode in="ws"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

// White becomes nothing, the rest gets the color of the icon. In the icon's own svg, so currentColor is the color of its text.
export const seeMarkup = (id, color = "var(--c)") => `<filter id="${id}" ${AROUND} color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 0 0 1 0" result="a"/><feFlood flood-color="${color}"/><feComposite in2="a" operator="in"/></filter>`;
// The name has a random part: two copies of this file on one page must not use each other's filter.
const mine = Math.random().toString(36).slice(2, 8);
let sees = 0;
function seeThrough(svg) {
  let f = svg.querySelector(":scope > filter");
  if (!f) { svg.insertAdjacentHTML("beforeend", seeMarkup(`k-see-${mine}-${++sees}`)); f = svg.lastElementChild; }
  return f.id;
}

// Every style as CSS. Also read by tools/draw, which draws icons without a browser.
export const STYLE_CSS = `
  svg[data-variant=outline] .sh, svg[data-variant=outline] .hl,
  svg[data-variant=line] .sh, svg[data-variant=line] .hl,
  svg[data-variant=duotone] .sh, svg[data-variant=duotone] .hl,
  svg[data-small] .dt, svg[data-small] .hl { display: none; }
  svg[data-missing] { opacity: .28; filter: grayscale(1); }
  svg[data-variant=outline] .k-v [fill]:not([fill=none]) { fill: var(--k-paper, #fff); stroke: var(--c); stroke-width: var(--k-sw); stroke-linejoin: round; }
  svg[data-variant=outline] .k-v [stroke]:not([stroke=none]) { stroke: var(--c); }
  svg[data-variant=line]:not([data-layer]) .k-v [fill]:not([fill=none]) { fill: var(--k-paper, #fff); stroke: var(--c); stroke-width: var(--k-sw); stroke-linejoin: round; }
  svg[data-variant=line]:not([data-layer]) .k-v [stroke]:not([stroke=none]) { stroke: var(--c); stroke-width: var(--k-sw); }
  svg[data-variant=duotone] .k-v [fill]:not([fill=none]) { fill: color-mix(in srgb, var(--c) 28%, var(--k-paper, #fff)); stroke: var(--c); stroke-width: var(--k-sw); stroke-linejoin: round; }
  svg[data-variant=duotone] .k-v [stroke]:not([stroke=none]) { stroke: var(--c); }
  svg[data-variant=outline] .k-v .k-thin, svg[data-variant=line] .k-v .k-thin, svg[data-variant=duotone] .k-v .k-thin { fill: var(--c); fill-opacity: 1; stroke: none; }

  /* Hand-drawn layers. Paint comes from here, never from the drawing. */
  svg[data-layer=glyph] .k-v *:not(.k-face *) { fill: var(--c); stroke: none; }
  svg[data-layer=glyph] .k-v .ko { fill: var(--k-ko, #fff); }
  /* Tonal: light body, details in the full color (knockouts and t2 shapes). */
  svg[data-layer=glyph][data-variant=tonal] .k-v * { fill: color-mix(in srgb, var(--c) 40%, #fff); }
  svg[data-layer=glyph][data-variant=tonal] .k-v .ko, svg[data-layer=glyph][data-variant=tonal] .k-v .t2,
  svg[data-layer=glyph][data-variant=tonal] .k-v .t2 * { fill: var(--c); }
  svg[data-layer=line] .k-v * { fill: none; stroke: var(--c); stroke-width: var(--k-sw); stroke-linecap: round; stroke-linejoin: round; }
  /* Detail dots are sized from the line weight, so they stay small and even across icons. */
  svg[data-layer=line] .k-v .dot { fill: var(--c); stroke: none; r: calc(var(--k-sw) * .8); }
  svg[data-layer=line][data-variant=line] .k-v .dot { r: calc(var(--k-sw) * .72); }
  svg[data-layer=glyph] .k-v .gap { fill: var(--k-ko, #fff); stroke: var(--k-ko, #fff); stroke-width: 2.5px; }
  svg[data-layer=line] .k-v .s { fill: var(--k-paper, #fff); }
  /* Fun: cartoon look from the line drawing: flat color shapes, navy ink outline, hard drop shadow. */
  svg[data-layer=line][data-variant=fun] .k-v * { stroke: var(--k-ink, #1b2340); stroke-width: calc(var(--k-sw) * var(--k-fun-w, 1)); }
  svg[data-layer=line][data-variant=fun] .k-v .s { fill: var(--c); }
  svg[data-layer=line][data-variant=fun] .k-v .s .s, svg[data-layer=line][data-variant=fun] .k-v .lt { fill: var(--k-cream, #fff8e8); }
  svg[data-layer=line][data-variant=fun] .k-v .ac { fill: var(--c2, var(--c)); }
  svg[data-layer=line][data-variant=fun] .k-v .a2 { fill: var(--c3, var(--c)); }
  svg[data-layer=line][data-variant=fun] .k-v .dot { fill: var(--k-ink, #1b2340); }
  /* Liquid lines (pour streams, drips) in fun take the accent color, so milk or soup does not pour navy. */
  svg[data-layer=line][data-variant=fun] .k-v .liq, svg[data-layer=line][data-variant=fun] .k-v .liq * { stroke: var(--c2, var(--c)); stroke-width: calc(var(--k-sw) * var(--k-fun-w, 1) * 1.25); }
  /* Lit parts glow warm in fun; navy made a light turning on read as switching off. */
  svg[data-layer=line][data-variant=fun] .k-v .lit { fill: var(--k-glow, #ffd65c); }
  svg[data-layer=line][data-variant=duotone] .k-v .s { fill: color-mix(in srgb, var(--c) 26%, var(--k-paper, #fff)); }
  svg[data-layer] .k-v g { fill: none; stroke: none; }
  svg[data-layer=glyph] .k-v .lit { fill: var(--k-ko, #fff); }
  svg[data-layer=line] .k-v .lit { fill: var(--c); stroke: none; }
  ` + GLASS_CSS + SIMPLE_CSS;

let css;
function ensureDefs() {
  if (!css?.isConnected) {
    css ??= Object.assign(document.createElement("style"), { textContent: STYLE_CSS });
    document.head.append(css);
  }
  if (document.getElementById("k-defs")) return; // looked up each time: a page router may have swapped the body
  const defs = document.createElementNS(NS, "svg");
  defs.id = "k-defs";
  defs.setAttribute("aria-hidden", "true");
  defs.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
  defs.innerHTML = `
    <filter id="k-glass" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/>
      <feSpecularLighting in="b" surfaceScale="3" specularConstant=".9" specularExponent="22" lighting-color="#fff" result="s">
        <fePointLight x="10" y="-20" z="40"/></feSpecularLighting>
      <feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>
      <feColorMatrix in="SourceGraphic" type="saturate" values="1.15" result="src"/>
      <feComponentTransfer in="src" result="srcA"><feFuncA type="linear" slope=".8"/></feComponentTransfer>
      <feComposite in="si" in2="srcA" operator="arithmetic" k2=".85" k3="1"/>
    </filter>
    ${funMarkup()}${funMarkup(true)}${stickerMarkup()}${stickerMarkup(true)}
    <pattern id="k-dotpat" width="2.4" height="2.4" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r=".95" fill="#fff"/></pattern>
    <mask id="k-dots" maskUnits="userSpaceOnUse" x="-12" y="-12" width="72" height="72">
      <rect x="-12" y="-12" width="72" height="72" fill="url(#k-dotpat)"/></mask>`;
  document.body.prepend(defs);
}

function tonalFilter(color) {
  const id = `k-tonal-${color.replace("#", "")}`;
  if (document.getElementById(id)) return id;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
  const dark = [r, g, b].map((c) => (c * 0.55).toFixed(3));
  const light = [r, g, b].map((c) => (c + (1 - c) * 0.72).toFixed(3));
  const f = document.createElementNS(NS, "filter");
  f.id = id;
  f.setAttribute("color-interpolation-filters", "sRGB");
  f.innerHTML = `<feColorMatrix type="saturate" values="0"/><feComponentTransfer>
    <feFuncR type="table" tableValues="${dark[0]} ${light[0]}"/><feFuncG type="table" tableValues="${dark[1]} ${light[1]}"/>
    <feFuncB type="table" tableValues="${dark[2]} ${light[2]}"/></feComponentTransfer>`;
  document.getElementById("k-defs").append(f);
  return id;
}

// Soft: blur, then cut the edge sharp again, so every corner comes out rounded (inside corners
// fill in, outside corners trim off). The unblurred colors, clipped to that outline, go on top,
// so knockouts and gaps inside the glyph stay crisp.
// slope: from edgeSlope(); 0 leaves the drawing as it is.
export const softMarkup = (id, slope) => (!slope ? `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feOffset in="SourceGraphic"/></filter>` : `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation=".9" result="b"/>
  <feComponentTransfer in="b" result="round"><feFuncA type="linear" slope="${slope}" intercept="${cutAt(slope)}"/></feComponentTransfer>
  <feComposite in="SourceGraphic" in2="round" operator="in" result="crisp"/>
  <feMerge><feMergeNode in="round"/><feMergeNode in="crisp"/></feMerge></filter>`);
function softFilter(slope) {
  const id = `k-soft-${String(slope).replace(".", "_")}`;
  if (!document.getElementById(id)) document.getElementById("k-defs").insertAdjacentHTML("beforeend", softMarkup(id, slope));
  return id;
}

// The filters need numbers. Any other CSS color ("tomato", rgb(), var(--brand)) is worked out by the
// browser: `svg` resolves it where the icon stands, one painted pixel turns it into numbers.
let pixel;
export function hexOf(c, svg, own = "#6b7280") {
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  if (/^#[0-9a-f]{3}$/i.test(c)) return "#" + [...c.slice(1)].map((d) => d + d).join("");
  const was = svg.style.color;
  svg.style.color = "";
  svg.style.color = c;
  const known = svg.style.color !== "", seen = getComputedStyle(svg).color;
  svg.style.color = was;
  pixel ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  if (!known || !seen || !pixel) return own;
  pixel.clearRect(0, 0, 1, 1);
  pixel.fillStyle = seen;
  pixel.fillRect(0, 0, 1, 1);
  return "#" + [...pixel.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v.toString(16).padStart(2, "0")).join("");
}

// A hidden icon has no size to measure, and glass sorts its shapes by size. Do it again when it shows.
let shows;
const later = new WeakMap();
export function whenShown(svg, redo) {
  later.delete(svg);
  shows?.unobserve(svg);
  if (!redo || !globalThis.ResizeObserver || svg.getClientRects().length) return;
  shows ??= new ResizeObserver((list) => {
    for (const { target } of list) {
      if (!target.getClientRects().length) continue;
      const go = later.get(target);
      later.delete(target);
      shows.unobserve(target);
      go?.();
    }
  });
  later.set(svg, redo);
  shows.observe(svg);
}

// Wrap the drawing once so styles never touch the animated parts directly.
function wrap(svg) {
  let w = svg.querySelector(":scope > g.k-v");
  if (!w) {
    w = document.createElementNS(NS, "g");
    w.setAttribute("class", "k-v");
    while (svg.firstChild) w.append(svg.firstChild);
    svg.append(w);
  }
  return w;
}

// Call right after the svg is in the page, before any animation runs.
export function prepare(svg) {
  ensureDefs();
  wrap(svg);
}

// size: the px size the icon is shown at (read from the page if left out).
// color: one color for every icon (a "look"); left out, each icon uses its own.
// bold: draw this icon with the line and the color of a simple icon.
export function applyVariant(svg, style, icon, { size, color, bold = false } = {}) {
  ensureDefs();
  const w = wrap(svg), hex = () => hexOf(color ?? icon.color, svg, icon.color);
  whenShown(svg, (style === "glass" || size == null) && (() => applyVariant(svg, style, icon, { size, color, bold })));
  const app = !!icon.simple || (bold && INK.has(style)); // as the interface of an app needs it
  setLayer(svg, w, icon, style, app && !icon.simple);
  const px = size ?? Math.round(svg.getBoundingClientRect().width) ?? 48;
  svg.dataset.variant = style;
  if (w.dataset.from && w.dataset.from !== "svg") svg.dataset.layer = w.dataset.from.replace("pen", "line");
  else delete svg.dataset.layer;
  svg.toggleAttribute("data-small", px > 0 && px <= 24);
  svg.toggleAttribute("data-simple", !!icon.simple);
  svg.toggleAttribute("data-bold", app && !icon.simple);
  svg.style.setProperty("--k-sw", `${weight(style, px, app)}px`);
  svg.style.setProperty("--c", color ?? inkOf(style, icon, bold));
  // Accent (leaves, stems, a second material): the icon's own accent, or the look color when a look is set.
  svg.style.setProperty("--c2", color ?? icon.accent ?? icon.color);
  // An icon with a badge has two accents: the badge has the first, the thing under it keeps its own.
  svg.style.setProperty("--c3", color ?? icon.accent2 ?? icon.color);
  // Glow color for fun lit parts: warm yellow unless the icon says otherwise (a blue drop, a white puff).
  if (icon.glowColor) svg.style.setProperty("--k-glow", icon.glowColor);
  else svg.style.removeProperty("--k-glow");
  w.style.filter = "";
  w.removeAttribute("mask");
  svg.querySelectorAll(".k-face").forEach((f) => f.remove());
  if (["outline", "line", "duotone"].includes(style) && !svg.dataset.layer) markThin(w);
  // Hand-drawn glyphs get tonal from CSS; the filter is only for icons still drawn in color alone.
  if (style === "tonal" && !svg.dataset.layer) w.style.filter = `url(#${tonalFilter(hex())})`;
  // Glyphs are drawn with real corners; the soft filter rounds them all the same way.
  // Simple icons have round corners already; their solid style makes the holes open instead.
  const edge = edgeSlope(px, globalThis.devicePixelRatio);
  const see = seesThrough(style, icon, bold);
  svg.toggleAttribute("data-see", see);
  if (!see) svg.querySelector(":scope > filter")?.remove();
  const plain = !!icon.simple && style !== "glass" && !see;
  const soft = see ? `url(#${seeThrough(svg)}) ` : svg.dataset.layer === "glyph" && !plain ? `url(#${softFilter(edge)}) ` : "";
  if (soft) w.style.filter = soft;
  svg.toggleAttribute("data-glass", style === "glass" && !!soft);
  // The old gloss is only for icons that have no glyph yet.
  if (style === "glass") w.style.filter = soft ? `url(#${glassFilter(document.getElementById("k-defs"), hex(), sortGlass(w, icon), edge)})` : "url(#k-glass)";
  const tail = icon.simple ? "-simple" : "";
  if (style === "fun") w.style.filter = `url(#k-fun${tail})`;
  if (style === "sticker") w.style.filter = `${soft}url(#k-sticker${tail})`;
  if (style === "dots") w.setAttribute("mask", "url(#k-dots)");
  if (style === "alive") addFace(svg, w, icon);
}

// Show the layer this style is drawn from (or the color drawing if the icon
// has no such layer). Swapping drops running animations; parts are looked up
// fresh on every play, so the next click animates the new layer.
const inner = (markup) => markup.slice(markup.indexOf(">") + 1, markup.lastIndexOf("</svg>"));
function setLayer(svg, w, icon, style, bold) {
  const want = layerFor(style);
  const have = want !== "svg" && icon[want] ? want : "svg";
  // Auto-derived outline/glyph is never good enough to ship: show it faded and marked until the layer is drawn.
  if (have !== want) svg.dataset.missing = want;
  else delete svg.dataset.missing;
  const from = have === "line" && (style === "line" || bold) ? "pen" : have;
  if ((w.dataset.from ?? "svg") === from) return;
  for (const a of svg.getAnimations({ subtree: true })) a.cancel();
  w.innerHTML = from === "svg" ? inner(icon.svg) : from === "pen" ? penned(icon.line, icon.pen) : icon[from];
  w.dataset.from = from;
  delete w.dataset.thin;
}

// A filled shape no wider than a line (on its short side) reads as a line:
// fill it with the line color rather than drawing two strokes round it.
const THIN = 4.5;
function markThin(w) {
  if (w.dataset.thin) return;
  w.dataset.thin = "1";
  for (const el of w.querySelectorAll("path, rect, circle, ellipse, polygon")) {
    if (el.closest(".sh, .hl") || el.getAttribute("fill") === "none" || !el.hasAttribute("fill")) continue;
    let bb;
    try { bb = el.getBBox(); } catch { continue; }
    if (bb.width && bb.height && Math.min(bb.width, bb.height) <= THIN) el.classList.add("k-thin");
  }
}

// Eyes go where the icon says (icon.face = { part, x, y, s }), or on the
// middle of the drawing. Inside a part, they move with it.
function addFace(svg, w, icon) {
  let { part, x, y, s } = icon.face ?? {};
  if (x == null) {
    const bb = w.getBBox();
    if (!bb.width) return;
    x = bb.x + bb.width / 2;
    y = bb.y + bb.height * 0.56;
    s = Math.max(0.5, Math.min(1.2, Math.min(bb.width, bb.height) / 26));
  }
  s ??= 1;
  const host = (part && svg.querySelector(`[data-part="${part}"]`)) || w;
  const g = document.createElementNS(NS, "g");
  g.setAttribute("class", "k-face");
  const dx = 2.3 * s;
  g.innerHTML = [-1, 1].map((d) => `
    <circle cx="${x + d * (dx + 1.9 * s)}" cy="${y + 2 * s}" r="${1.1 * s}" fill="#ff7a90" opacity=".5"/>
    <ellipse cx="${x + d * dx}" cy="${y}" rx="${1.55 * s}" ry="${1.85 * s}" fill="#fff"/>
    <circle cx="${x + d * dx + 0.2 * s}" cy="${y + 0.25 * s}" r="${0.95 * s}" fill="#1f2937"/>
    <circle cx="${x + d * dx + 0.55 * s}" cy="${y - 0.25 * s}" r="${0.33 * s}" fill="#fff"/>`).join("");
  host.append(g);
}
