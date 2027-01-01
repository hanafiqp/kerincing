// Glass style: frosted glass, not just gloss. The icon's main shape is a pale sheet of glass;
// what lies behind it is solid and dark, and is really blurred where the glass covers it.
//
// Browsers cannot blur "what is behind" one SVG shape, and copies of the drawing would not
// follow the animation. So the drawing itself carries the depth as color: back shapes are
// painted red, the glass green, details blue, blended so overlaps keep all of them. One filter
// on the whole icon then reads each color as a mask and builds the material, every frame.
//
// Which shape is what: the biggest shape is the glass (the front one, if two are about as big); smaller shapes lying on it are details;
// the rest is behind. An icon can overrule that per part:  glass: { front: ["lid"], back: ["body"] }
// An icon that is one single shape gets a shifted copy of itself behind the glass.

export const GLASS_CSS = `
  svg[data-glass] .k-v * { mix-blend-mode: screen; stroke: none; }
  svg[data-glass] .k-v .gap { display: none; }
  svg[data-glass][data-layer=glyph] .k-v .g-back { fill: #f00; }
  svg[data-glass][data-layer=glyph] .k-v .g-front { fill: #0f0; }
  svg[data-glass][data-layer=glyph] .k-v .g-top { fill: #00f; }
  svg[data-glass][data-layer=glyph] .k-v .g-over { mix-blend-mode: normal; isolation: isolate; }
  svg[data-glass][data-layer=glyph] .k-v .lit { fill: #000; mix-blend-mode: normal; }
`;

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (c, to, k) => `rgb(${c.map((v, i) => Math.round(v + (to[i] - v) * k)).join(",")})`;
const WHITE = [255, 255, 255], INK = [16, 18, 34];

// The rounding filters blur the shape and cut its edge sharp again. The cut must fade over about one
// screen pixel: steeper turns a small icon into stairs, flatter leaves a big one blurry.
// px: size the icon is shown at. dpr: screen pixels per CSS pixel. In steps, so icons share filters.
// The numbers are measured: they give an edge as soft as a plain shape's (tools/draw/draw.test.mjs).
// 0 means leave the edge alone: up to 36 screen pixels the rounding is under half a pixel, too small to
// see, while the cut still costs smoothness.
export function edgeSlope(px, dpr) {
  const dots = (px || 48) * (dpr || 1), want = 1.4 * (dots / 48) ** 1.2;
  if (dots <= 36) return 0;
  return [1.2, 1.5, 2, 2.8, 4, 5.6, 8, 11].find((s) => want <= s * 1.19) ?? 16;
}
export const cutAt = (slope) => +(0.5 - 0.444 * slope).toFixed(3); // the edge stays where it is, however steep

// One filter per color and edge, and one more for single shapes (`solo`).
export function glassFilter(defs, color, solo, slope) {
  const id = `k-glass-${color.replace("#", "")}${solo ? "-solo" : ""}-${String(slope).replace(".", "_")}`;
  if (!document.getElementById(id)) defs.insertAdjacentHTML("beforeend", glassMarkup(id, color, solo, slope));
  return id;
}
export function glassMarkup(id, color, solo, slope) {
  const c = hex(color);
  const pick = (ch) => `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${["1 0 0", "0 1 0", "0 0 1"][ch]} 0 0`;
  // Rounds the corners the way the soft filter does for the other glyph styles.
  const round = (from, to) => (!slope ? `<feOffset in="${from}" result="${to}"/>` : `<feGaussianBlur in="${from}" stdDeviation=".8"/><feComponentTransfer result="${to}"><feFuncA type="linear" slope="${slope}" intercept="${cutAt(slope)}"/></feComponentTransfer>`);
  const fill = (col, mask, out, op = 1) => `<feFlood flood-color="${col}" flood-opacity="${op}"/><feComposite in2="${mask}" operator="in" result="${out}"/>`;
  return `<filter id="${id}" x="-14" y="-14" width="76" height="76" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-color="#000" result="black"/>
    <feMerge result="flat"><feMergeNode in="black"/><feMergeNode in="SourceGraphic"/></feMerge>
    <feColorMatrix in="flat" values="${pick(1)}" result="f0"/>${round("f0", "front")}
    ${solo ? `<feOffset in="front" dx="-3.6" dy="-2.6" result="back"/>` : `<feColorMatrix in="flat" values="${pick(0)}" result="b0"/>${round("b0", "back")}`}
    <feColorMatrix in="flat" values="${pick(2)}" result="top"/>
    <!-- A soft ramp from top (1) to bottom (0), for the shading. -->
    <feFlood x="-14" y="-40" width="76" height="62" flood-color="#fff"/><feGaussianBlur x="-14" y="-40" width="76" height="104" stdDeviation="0 10" result="ramp"/>

    ${fill(mix(c, INK, 0.5), "back", "backDark")}
    <feComposite in="back" in2="ramp" operator="in" result="backTop"/>${fill(mix(c, INK, 0.12), "backTop", "backLight", 0.85)}
    <feMerge result="backAll"><feMergeNode in="backDark"/><feMergeNode in="backLight"/></feMerge>
    <!-- The glass throws a soft shadow on what is behind it. -->
    <feGaussianBlur in="front" stdDeviation="1.6" result="fb"/><feOffset in="fb" dy=".8"/><feComposite in2="back" operator="in" result="cast"/>${fill("#000", "cast", "shadow", 0.35)}
    <feMerge><feMergeNode in="backAll"/><feMergeNode in="shadow"/></feMerge><feComposite in2="front" operator="out" result="behind"/>

    ${fill(mix(c, WHITE, 0.46), "front", "sheet", 0.88)}
    <feComposite in="front" in2="ramp" operator="in" result="frontTop"/>${fill(mix(c, WHITE, 0.86), "frontTop", "sheen", 0.86)}
    <!-- The frosting: what is behind, blurred, seen only through the glass. -->
    <feGaussianBlur in="backAll" stdDeviation="2.3"/><feComponentTransfer result="blurred"><feFuncA type="linear" slope=".78"/></feComponentTransfer>
    <feComposite in="blurred" in2="front" operator="in" result="frost"/>
    <!-- Light catches the upper edge; a hair of it runs all the way round. -->
    <feOffset in="front" dx=".25" dy=".75" result="down"/><feComposite in="front" in2="down" operator="out" result="edgeTop"/>${fill("#fff", "edgeTop", "rimTop", 0.95)}
    <feMorphology in="front" operator="erode" radius=".4" result="less"/><feComposite in="front" in2="less" operator="out" result="edge"/>${fill("#fff", "edge", "rim", 0.38)}

    <!-- Details: dark on the glass or on their own, light on the dark shapes behind. -->
    <feComposite in="back" in2="front" operator="out" result="bare"/>
    <feComposite in="top" in2="bare" operator="out" result="onGlass"/>${fill(mix(c, INK, 0.58), "onGlass", "detail")}
    <feComposite in="top" in2="bare" operator="in" result="onDark"/>${fill(mix(c, WHITE, 0.82), "onDark", "detailLight")}
    <feMerge><feMergeNode in="behind"/><feMergeNode in="sheet"/><feMergeNode in="sheen"/><feMergeNode in="frost"/><feMergeNode in="rim"/><feMergeNode in="rimTop"/><feMergeNode in="detail"/><feMergeNode in="detailLight"/></feMerge></filter>`;
}

// Sort the glyph's shapes into glass, behind and details. Returns true if it is one single shape.
export function sortGlass(w, icon) {
  const shapes = [...w.querySelectorAll("path, rect, circle, ellipse, polygon")].filter((e) => !e.closest(".gap, .lit, defs"));
  const partsOf = (e) => { const out = []; for (let p = e.closest("[data-part]"); p; p = p.parentElement?.closest("[data-part]")) out.push(p.dataset.part); return out; };
  const said = (e) => partsOf(e).map((p) => (icon.glass?.front?.includes(p) ? "front" : icon.glass?.back?.includes(p) ? "back" : icon.glass?.top?.includes(p) ? "top" : null)).find(Boolean);
  const hidden = (e) => { for (let p = e; p && p !== w; p = p.parentElement) if (p.getAttribute("opacity") === "0") return true; return false; };
  const box = (e) => { // in the icon's own grid, so shapes inside moved groups compare fairly
    try {
      const b = e.getBBox(), m = w.getCTM().inverse().multiply(e.getCTM());
      const xs = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
      const x = Math.min(...xs.map((p) => p[0])), y = Math.min(...xs.map((p) => p[1]));
      return { x, y, r: Math.max(...xs.map((p) => p[0])), b: Math.max(...xs.map((p) => p[1])) };
    } catch { return { x: 0, y: 0, r: 0, b: 0 }; }
  };
  const area = (b) => Math.max(0, b.r - b.x) * Math.max(0, b.b - b.y);
  const inside = (a, b) => { const o = area({ x: Math.max(a.x, b.x), y: Math.max(a.y, b.y), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) }); return area(a) ? o / area(a) : 0; };
  const boxes = new Map(shapes.map((e) => [e, box(e)])); // all measured before a class changes: reading in between makes the browser work twice
  const main = shapes.filter((e) => !e.closest(".ko")).map((e) => ({ e, b: boxes.get(e), said: said(e), hidden: hidden(e) }));
  const seen = main.filter((m) => !m.hidden);
  const front = seen.filter((m) => m.said === "front");
  if (!front.length) {
    // The biggest shape; between shapes of about that size, the one drawn last lies in front.
    const open = seen.filter((m) => !m.said), most = Math.max(0, ...open.map((m) => area(m.b)));
    const free = open.filter((m) => area(m.b) >= most * 0.6).pop();
    if (free) { free.said = "front"; front.push(free); }
  }
  for (const e of shapes) e.classList.remove("g-back", "g-front", "g-top");
  for (const e of w.querySelectorAll(".g-over")) e.classList.remove("g-over");
  let behind = 0;
  for (const m of main) {
    const lead = front[0];
    let role = m.said;
    if (!role) {
      const later = lead && main.indexOf(m) > main.indexOf(lead), on = lead && inside(m.b, lead.b) > 0.85;
      // A twin of the glass (the other wheel, the second slice) is glass too.
      const twin = lead && !m.hidden && inside(m.b, lead.b) < 0.1 && area(m.b) > area(lead.b) * 0.7;
      role = m.hidden ? "back" : twin ? "front" : later && on && area(m.b) < area(lead.b) * 0.6 ? "top" : "back";
    }
    if (role === "back" && !m.hidden) behind++;
    m.e.classList.add(`g-${role}`);
  }
  for (const e of shapes) if (e.closest(".ko")) e.classList.add("g-top");
  // A window is a cut with something drawn in it: the dots of a QR code, the lines on a clipboard. Cut and drawing would get one color.
  // So the drawing covers the window, in the color of the shape the window is cut in. Not if it fills the window (juice in a glass); such an icon says so:  glass: { filled: true }
  const cuts = shapes.filter((e) => e.closest(".ko")), at = new Map(shapes.map((e, n) => [e, n]));
  for (const e of cuts) {
    const b = boxes.get(e), ground = seen.findLast((m) => at.get(m.e) < at.get(e) && inside(b, m.b) > 0.85);
    const drawn = ground ? seen.filter((m) => at.get(m.e) > at.get(e) && m.said !== "front" && inside(m.b, b) > 0.85 && area(m.b) < area(b) * 0.9) : [];
    if (!drawn.length || icon.glass?.filled) continue;
    const role = ["g-back", "g-top"].find((c) => ground.e.classList.contains(c)) ?? "g-front";
    for (const m of drawn) { m.e.classList.remove("g-top", "g-back", "g-front"); m.e.classList.add(role, "g-over"); }
    // A group is blended as one picture, so a group of such drawings covers the window too.
    for (const m of drawn) for (let g = m.e.parentElement; g && g !== w && !g.contains(e); g = g.parentElement) {
      const own = shapes.filter((s) => g.contains(s)), cover = own.filter((s) => s.classList.contains("g-over"));
      // A cut in the group needs a shape of the group under it, or it would lose what it is cut from. Unless that is cut out here already.
      if (!own.every((s) => cover.includes(s) || (s.closest(".ko") && ((role === "g-front" && inside(boxes.get(s), b) > 0.85) || cover.some((c) => inside(boxes.get(s), boxes.get(c)) > 0.85))))) break;
      g.classList.add("g-over");
    }
  }
  // A badge on a window or another detail: its own sign would melt into that, so the whole badge covers it.
  const badge = icon.glass?.front?.includes("mark") && w.querySelector('[data-part="mark"]');
  if (badge) {
    const own = seen.filter((m) => badge.contains(m.e));
    if (shapes.some((e) => e.classList.contains("g-top") && !badge.contains(e) && !hidden(e) && own.some((m) => at.get(m.e) > at.get(e) && inside(m.b, boxes.get(e)) > 0.02))) badge.classList.add("g-over");
  }
  return behind === 0;
}
