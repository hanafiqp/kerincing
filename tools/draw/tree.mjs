// A very small stand-in for the browser's SVG tree: enough for the studio's own code (the checker
// in verbs.js, the glass sorter, the motions) to run on an icon without a browser.
const SHAPES = new Set(["path", "rect", "circle", "ellipse", "line", "polygon", "polyline"]);

// ---- matrices: [a, b, c, d, e, f] ----
export const I = [1, 0, 0, 1, 0, 0];
export const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
export const invert = ([a, b, c, d, e, f]) => { const k = a * d - b * c || 1e-9; return [d / k, -b / k, -c / k, a / k, (c * f - d * e) / k, (b * e - a * f) / k]; };
export const apply = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const rad = (d) => (d * Math.PI) / 180;
const turn = (d) => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return [c, s, -s, c, 0, 0]; };
export function matrix(text) {
  let m = I;
  for (const [, name, raw] of (text ?? "").matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = raw.trim().split(/[\s,]+/).map(parseFloat);
    if (name === "matrix") m = mul(m, v);
    else if (name === "translate") m = mul(m, [1, 0, 0, 1, v[0], v[1] ?? 0]);
    else if (name === "translateX") m = mul(m, [1, 0, 0, 1, v[0], 0]);
    else if (name === "translateY") m = mul(m, [1, 0, 0, 1, 0, v[0]]);
    else if (name === "scale") m = mul(m, [v[0], 0, 0, v[1] ?? v[0], 0, 0]);
    else if (name === "scaleX") m = mul(m, [v[0], 0, 0, 1, 0, 0]);
    else if (name === "scaleY") m = mul(m, [1, 0, 0, v[0], 0, 0]);
    else if (name === "rotate") m = mul(m, v.length > 2 ? mul(mul([1, 0, 0, 1, v[1], v[2]], turn(v[0])), [1, 0, 0, 1, -v[1], -v[2]]) : turn(v[0]));
    else if (name === "skewX") m = mul(m, [1, 0, Math.tan(rad(v[0])), 1, 0, 0]);
    else if (name === "skewY") m = mul(m, [1, Math.tan(rad(v[0])), 0, 1, 0, 0]);
    else throw new Error(`transform ${name} is not known to tools/draw`);
  }
  return m;
}

// ---- outline of a path, as points ----
export function pathPoints(d) {
  const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? [], out = [];
  let i = 0, x = 0, y = 0, sx = 0, sy = 0, cmd = "", px = 0, py = 0;
  const num = () => parseFloat(t[i++]);
  // Arc flags may be written without a space ("0 01 5"); the icons keep them apart.
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) cmd = t[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0, x0 = x, y0 = y;
    const curve = (a, b, c, e, X, Y) => { for (let k = 1; k <= 16; k++) { const q = k / 16, r = 1 - q; out.push([r ** 3 * x0 + 3 * r * r * q * a + 3 * r * q * q * c + q ** 3 * X, r ** 3 * y0 + 3 * r * r * q * b + 3 * r * q * q * e + q ** 3 * Y]); } };
    if (C === "Z") { x = sx; y = sy; if (/[^a-zA-Z]/.test(t[i] ?? "a")) i++; continue; }
    if (C === "M") { x = ox + num(); y = oy + num(); sx = x; sy = y; out.push([x, y]); cmd = rel ? "l" : "L"; }
    else if (C === "L") { x = ox + num(); y = oy + num(); out.push([x, y]); }
    else if (C === "H") { x = ox + num(); out.push([x, y]); }
    else if (C === "V") { y = oy + num(); out.push([x, y]); }
    else if (C === "C" || C === "S") {
      const a = C === "C" ? ox + num() : 2 * x - px, b = C === "C" ? oy + num() : 2 * y - py, c = ox + num(), e = oy + num();
      x = ox + num(); y = oy + num(); curve(a, b, c, e, x, y); px = c; py = e; continue;
    } else if (C === "Q" || C === "T") {
      const a = C === "Q" ? ox + num() : 2 * x - px, b = C === "Q" ? oy + num() : 2 * y - py;
      x = ox + num(); y = oy + num(); curve(x0 + (2 / 3) * (a - x0), y0 + (2 / 3) * (b - y0), x + (2 / 3) * (a - x), y + (2 / 3) * (b - y), x, y); px = a; py = b; continue;
    } else if (C === "A") {
      let rx = Math.abs(num()), ry = Math.abs(num()); const phi = rad(num()), large = num(), sweep = num();
      x = ox + num(); y = oy + num();
      const c = Math.cos(phi), s = Math.sin(phi), dx = (x0 - x) / 2, dy = (y0 - y) / 2, u = c * dx + s * dy, v = -s * dx + c * dy;
      const over = (u / rx) ** 2 + (v / ry) ** 2;
      if (over > 1) { rx *= Math.sqrt(over); ry *= Math.sqrt(over); }
      const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * v * v - ry * ry * u * u) / (rx * rx * v * v + ry * ry * u * u || 1e-9)));
      const cu = (k * rx * v) / ry, cv = (-k * ry * u) / rx, cx = c * cu - s * cv + (x0 + x) / 2, cy = s * cu + c * cv + (y0 + y) / 2;
      const a0 = Math.atan2((v - cv) / ry, (u - cu) / rx); let da = Math.atan2((-v - cv) / ry, (-u - cu) / rx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      for (let q = 1; q <= 24; q++) { const a = a0 + (da * q) / 24, X = rx * Math.cos(a), Y = ry * Math.sin(a); out.push([c * X - s * Y + cx, s * X + c * Y + cy]); }
    } else throw new Error(`path command ${cmd} in "${d}"`);
    px = x; py = y;
  }
  if (out.some((p) => p.some(Number.isNaN))) throw new Error(`broken path "${d}"`);
  return out;
}

const DATA = (el) => new Proxy({}, { get: (_, k) => el.attrs[`data-${String(k).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}`] });

export class Node {
  constructor(tag, attrs = {}, parent = null) { this.tag = tag; this.tagName = tag; this.attrs = attrs; this.parentElement = parent; this.children = []; this.style = {}; this.dataset = DATA(this); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  hasAttribute(k) { return k in this.attrs; }
  get classes() { return (this.attrs.class ?? "").split(/\s+/).filter(Boolean); }
  get classList() {
    const set = (f) => (...n) => { this.attrs.class = f(this.classes, n).join(" "); };
    return { add: set((c, n) => [...new Set([...c, ...n])]), remove: set((c, n) => c.filter((x) => !n.includes(x))), contains: (n) => this.classes.includes(n) };
  }
  matches(sel) {
    return sel.split(",").some((one) => {
      const [, tag, rest] = one.trim().match(/^([\w-]*)(.*)$/);
      if (tag && tag !== this.tag) return false;
      return [...rest.matchAll(/\.([\w-]+)|\[([\w-]+)(?:="?([^"\]]*)"?)?\]|(.)/g)].every(([, cls, at, val, bad]) => {
        if (bad) throw new Error(`selector "${sel}" is not known to tools/draw`);
        return cls ? this.classes.includes(cls) : at in this.attrs && (val == null || this.attrs[at] === val);
      });
    });
  }
  closest(sel) { for (let n = this; n; n = n.parentElement) if (n.matches(sel)) return n; return null; }
  contains(o) { for (let n = o; n; n = n.parentElement) if (n === this) return true; return false; }
  *walk() { for (const c of this.children) { yield c; yield* c.walk(); } }
  querySelectorAll(sel) { return [...this.walk()].filter((n) => n.matches(sel)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] ?? null; }
  points() { // in this element's own coordinates, the way getBBox measures
    const n = (k) => parseFloat(this.attrs[k] ?? 0), t = this.tag;
    if (t === "path") return pathPoints(this.attrs.d ?? "");
    if (t === "rect") return [[n("x"), n("y")], [n("x") + n("width"), n("y") + n("height")]];
    if (t === "circle") return [[n("cx") - n("r"), n("cy") - n("r")], [n("cx") + n("r"), n("cy") + n("r")]];
    if (t === "ellipse") return [[n("cx") - n("rx"), n("cy") - n("ry")], [n("cx") + n("rx"), n("cy") + n("ry")]];
    if (t === "line") return [[n("x1"), n("y1")], [n("x2"), n("y2")]];
    if (SHAPES.has(t)) { const v = (this.attrs.points ?? "").trim().split(/[\s,]+/).map(Number), out = []; for (let i = 0; i + 1 < v.length; i += 2) out.push([v[i], v[i + 1]]); return out; }
    return this.children.filter((c) => c.tag !== "defs").flatMap((c) => { const m = matrix(c.attrs.transform); return c.points().map((p) => apply(m, p)); });
  }
  getBBox() {
    const p = this.points(); if (!p.length) return { x: 0, y: 0, width: 0, height: 0 };
    const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
  }
  getCTM() {
    let m = I; for (let n = this; n; n = n.parentElement) m = mul(matrix(n.attrs.transform), m);
    const wrap = (v) => ({ a: v[0], b: v[1], c: v[2], d: v[3], e: v[4], f: v[5], inverse: () => wrap(invert(v)), multiply: (o) => wrap(mul(v, [o.a, o.b, o.c, o.d, o.e, o.f])) });
    return wrap(m);
  }
  toString() {
    const a = Object.entries(this.attrs).map(([k, v]) => ` ${k}="${v}"`).join("");
    return this.children.length ? `<${this.tag}${a}>${this.children.join("")}</${this.tag}>` : `<${this.tag}${a}/>`;
  }
}

export function parse(markup) {
  const root = new Node("svg", { viewBox: "0 0 48 48", xmlns: "http://www.w3.org/2000/svg" }), body = new Node("g", { class: "k-v" }, root);
  root.children.push(body);
  let at = body; const open = [];
  for (const [all, close, tag, raw, self] of markup.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(\/?)([\w-]+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g)) {
    if (tag === "svg") continue;
    if (close) { const was = open.pop(); if (was?.tag !== tag) throw new Error(`"</${tag}>" closes "<${was?.tag}>"`); at = was.parentElement; continue; }
    const attrs = {};
    for (const [, k, v, w] of raw.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) { if (k in attrs) throw new Error(`"${k}" twice in ${all}`); attrs[k] = v ?? w; }
    const el = new Node(tag, attrs, at); at.children.push(el);
    if (!self) { open.push(el); at = el; }
  }
  if (open.length) throw new Error(`"<${open.pop().tag}>" is never closed`);
  const seen = (markup.replace(/<!--[\s\S]*?-->/g, "").match(/</g) ?? []).length, read = (markup.replace(/<!--[\s\S]*?-->/g, "").match(/<\/?[\w-]+(?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*\s*\/?>/g) ?? []).length;
  if (seen !== read) throw new Error("some markup could not be read (a missing quote, or an attribute without a value?)");
  return root;
}
