// Pictures of resting Glass icons, many at a time.
//
// The Glass style is an SVG filter of some forty steps, worked out per icon. A screen full of them
// stops the page for more than half a second. Here a batch of icons is drawn once, as flat red, green
// and blue masks on one sheet, and one WebGL shader makes the glass for the whole sheet together.
// It is the same recipe as glassMarkup() in studio/glass.js: change the two together.
// The live filter is only needed while an icon moves.
import { STYLE_CSS, hexOf, weight } from "../../../studio/variants.js";
import { cutAt, edgeSlope, sortGlass } from "../../../studio/glass.js";

const NS = "http://www.w3.org/2000/svg", BATCH = 24, COLS = 6;
export const PAD = 10, SIDE = 48 + PAD * 2; // a cell, in the units of the icon's 48 grid
const ZOOM = 1.45; // icons near the mouse swell this much; drawn that big, they stay sharp

const HEAD = `#version 300 es
precision highp float; uniform sampler2D a, b; uniform vec2 size; uniform float cell, k; out vec4 o;
vec4 at(sampler2D t, vec2 px) { return texture(t, px / size); }`;
const SHADERS = {
  // Two blurs at once: red with s.x, green with s.y. Blue goes along as it is.
  blur: `uniform vec2 dir, s;
    void main() { vec2 p = gl_FragCoord.xy, sum = vec2(0.), all = vec2(0.); int r = int(ceil(max(s.x, s.y) * 3.));
      for (int i = -r; i <= r; i++) { float d = float(i); vec2 w = vec2(s.x > 0. ? exp(-d * d / (2. * s.x * s.x)) : float(i == 0), s.y > 0. ? exp(-d * d / (2. * s.y * s.y)) : float(i == 0)); sum += w * at(a, p + dir * d).rg; all += w; }
      o = vec4(sum / all, at(a, p).b, 1.); }`,
  // Cuts the blurred edges sharp again. A single shape gets a shifted copy of itself behind the glass.
  round: `uniform float slope, cut; uniform float solo[${BATCH}];
    vec2 edge(vec2 p) { return clamp(at(a, p).rg * slope + cut, 0., 1.); }
    void main() { vec2 p = gl_FragCoord.xy; ivec2 c = ivec2(p / cell); vec2 e = edge(p); if (solo[c.y * ${COLS} + c.x] > .5) e.r = edge(p + vec2(3.6, 2.6) * k).g; o = vec4(e, at(a, p).b, 1.); }`,
  // a: the masks. b: the back and the front, blurred.
  glass: `uniform vec3 color[${BATCH}];
    vec4 pic; void over(vec3 c, float al) { pic = vec4(c * al, al) + pic * (1. - al); }
    void main() { vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y); ivec2 n = ivec2(p / cell); vec3 c = color[n.y * ${COLS} + n.x], W = vec3(1.), I = vec3(16., 18., 34.) / 255.;
      vec3 m = at(a, p).rgb; float back = m.r, front = m.g, top = m.b, y = mod(p.y, cell) / k - ${PAD}.;
      float t = (22. - y) / 14.1421, r = .5 + .5 * sign(t) * sqrt(1. - exp(-t * t * (1.27324 + .147 * t * t) / (1. + .147 * t * t))); // top (1) to bottom (0)
      vec3 dark = mix(c, I, .5), light = mix(c, I, .12); float la = .85 * r;
      pic = vec4(0.); over(dark, back); over(light, back * la);
      over(vec3(0.), .35 * back * at(b, p - vec2(0., .8) * k).g); pic *= 1. - front;
      over(mix(c, W, .46), front * .88); over(mix(c, W, .86), front * r * .86);
      vec4 bl = at(b, p); vec4 f = vec4(mix(dark, light, la), 1.) * bl.r * .78 * front; pic = f + pic * (1. - f.a);
      float less = front; for (int i = 0; i < 8; i++) { float q = float(i) * .7854; less = min(less, at(a, p + vec2(cos(q), sin(q)) * .4 * k).g); }
      over(W, front * (1. - less) * .38); over(W, front * (1. - at(a, p - vec2(.25, .75) * k).g) * .95);
      float bare = back * (1. - front); over(mix(c, I, .58), top * (1. - bare)); over(mix(c, W, .82), top * bare);
      o = pic; }`,
};

let gl, canvas, programs, targets, broken = false;
const texture = () => {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  for (const [k, v] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}`], gl[v]);
  return t;
};
function start() {
  canvas = document.createElement("canvas");
  canvas.addEventListener("webglcontextlost", () => { broken = true; });
  gl = canvas.getContext("webgl2", { antialias: false, depth: false, premultipliedAlpha: true });
  if (!gl) throw new Error("no WebGL 2");
  const part = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
  const vertex = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.), 0., 1.); }";
  programs = Object.fromEntries(Object.entries(SHADERS).map(([name, code]) => {
    const p = gl.createProgram();
    gl.attachShader(p, part(gl.VERTEX_SHADER, vertex));
    gl.attachShader(p, part(gl.FRAGMENT_SHADER, HEAD + code));
    gl.linkProgram(p); // the browser works on it in the background; asking for the result would wait
    return [name, p];
  }));
  targets = [0, 1, 2].map(() => ({ t: texture(), f: gl.createFramebuffer() }));
  targets.mask = texture();
}
// Ready the shaders while nothing else goes on, so the first use of Glass is as quick as the next.
async function ready() {
  if (!gl) start();
  const soon = gl.getExtension("KHR_parallel_shader_compile");
  for (const p of Object.values(programs)) {
    while (soon && !gl.getProgramParameter(p, soon.COMPLETION_STATUS_KHR) && !gl.isContextLost()) await new Promise((r) => setTimeout(r, 15));
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "WebGL is gone");
  }
}
let warm;
export const warmUp = () => (warm ??= ready());
function pass(name, from, to, set) {
  const p = programs[name], u = (n) => gl.getUniformLocation(p, n);
  gl.useProgram(p);
  gl.bindFramebuffer(gl.FRAMEBUFFER, to?.f ?? null);
  from.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u("ab"[i]), i); });
  gl.uniform2f(u("size"), canvas.width, canvas.height);
  set(u);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// Which shape is glass, which is behind: once per icon, measured in a hidden drawing.
const sorted = new WeakMap();
let bench;
function sort(icons) {
  const todo = icons.filter((i) => !sorted.has(i));
  if (!todo.length) return;
  if (!bench) {
    bench = document.createElementNS(NS, "svg");
    bench.setAttribute("aria-hidden", "true");
    bench.setAttribute("viewBox", "0 0 48 48");
    bench.style.cssText = "position:fixed;left:-99px;top:0;width:48px;height:48px;visibility:hidden;contain:strict";
  }
  document.body.append(bench);
  bench.innerHTML = todo.map((i) => `<g>${i.glyph}</g>`).join("");
  [...bench.children].forEach((g, n) => sorted.set(todo[n], { solo: sortGlass(g, todo[n]), g }));
  for (const i of todo) { const s = sorted.get(i); sorted.set(i, { solo: s.solo, markup: [...s.g.childNodes].map((x) => new XMLSerializer().serializeToString(x)).join("") }); }
  bench.remove();
}

async function make(batch, size, k, cell) {
  sort(batch.map((x) => x.icon));
  const w = COLS * cell, h = Math.ceil(batch.length / COLS) * cell, small = size <= 24 ? " data-small=\"\"" : "";
  const cells = batch.map(({ icon }, i) => `<svg x="${(i % COLS) * cell}" y="${Math.floor(i / COLS) * cell}" width="${cell}" height="${cell}" viewBox="${-PAD} ${-PAD} ${SIDE} ${SIDE}" data-glass="" data-layer="glyph" data-variant="glass"${small}${icon.simple ? ` data-simple="" style="--k-sw:${weight("glass", size, true)}px"` : ""}><g class="k-v">${sorted.get(icon).markup}</g></svg>`).join("");
  const img = new Image();
  img.src = URL.createObjectURL(new Blob([`<svg xmlns="${NS}" width="${w}" height="${h}"><style><![CDATA[${STYLE_CSS}]]></style><rect width="100%" height="100%"/>${cells}</svg>`], { type: "image/svg+xml" }));
  await img.decode();
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  gl.viewport(0, 0, w, h);
  gl.activeTexture(gl.TEXTURE0);
  for (const { t, f } of targets) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  }
  gl.bindTexture(gl.TEXTURE_2D, targets.mask);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  URL.revokeObjectURL(img.src);
  const [A, B, C] = targets, slope = edgeSlope(size, devicePixelRatio), solo = new Float32Array(BATCH), color = new Float32Array(BATCH * 3);
  batch.forEach((x, i) => { solo[i] = sorted.get(x.icon).solo ? 1 : 0; color.set([1, 3, 5].map((n) => parseInt(x.hex.slice(n, n + 2), 16) / 255), i * 3); });
  const blur = (from, to, x, y, s1, s2) => pass("blur", [from], to, (u) => { gl.uniform2f(u("dir"), x, y); gl.uniform2f(u("s"), s1 * k, s2 * k); });
  const soft = slope ? 0.8 : 0;
  blur(targets.mask, A, 1, 0, soft, soft);
  blur(A.t, B, 0, 1, soft, soft);
  pass("round", [B.t], A, (u) => { gl.uniform1f(u("cell"), cell); gl.uniform1f(u("k"), k); gl.uniform1f(u("slope"), slope || 1); gl.uniform1f(u("cut"), slope ? cutAt(slope) : 0); gl.uniform1fv(u("solo"), solo); });
  blur(A.t, B, 1, 0, 2.3, 1.6);
  blur(B.t, C, 0, 1, 2.3, 1.6);
  pass("glass", [A.t, C.t], null, (u) => { gl.uniform1f(u("cell"), cell); gl.uniform1f(u("k"), k); gl.uniform3fv(u("color"), color); });
  if (gl.isContextLost()) throw new Error("WebGL is gone");
  const url = URL.createObjectURL(await new Promise((r, no) => canvas.toBlob((b) => (b ? r(b) : no(new Error("no picture"))), "image/png")));
  const sheet = new Image();
  sheet.src = url;
  await sheet.decode(); // ready to show, so it never blinks
  batch.forEach((x, i) => x.done({ url, sheet, x: i % COLS, y: Math.floor(i / COLS), w: COLS, h: Math.ceil(batch.length / COLS) }));
}

const made = new Map(); // icon, color and size -> its place on a sheet
let queue = [], busy = false;
const keyOf = (icon, hex, size) => `${icon.name} ${hex} ${size} ${devicePixelRatio}`;
async function work() {
  if (busy) return;
  busy = true;
  while (queue.length && !broken) {
    const { size } = queue[0], batch = queue.filter((x) => x.size === size).slice(0, BATCH);
    queue = queue.filter((x) => !batch.includes(x));
    const cell = Math.round((SIDE * size * devicePixelRatio * ZOOM) / 48);
    try {
      await warmUp();
      await make(batch, size, cell / SIDE, cell);
    } catch (e) { console.warn("Glass is drawn live:", e.message); broken = true; for (const x of batch) x.done(null); }
  }
  for (const x of queue.splice(0)) x.done(null);
  busy = false;
}

// The picture if there is one, else a promise of it. null: this browser cannot, use the live filter.
export function glassPicture(icon, { color, size, svg }) {
  if (broken || !icon.glyph) return null;
  const hex = hexOf(color ?? icon.color, svg, icon.color), key = keyOf(icon, hex, size), have = made.get(key);
  if (have) return have;
  if (made.size > 4000) made.clear();
  const wait = new Promise((done) => queue.push({ icon, hex, size, done: (p) => { if (p) made.set(key, p); else made.delete(key); done(p); } }));
  made.set(key, wait);
  setTimeout(work); // what is asked for together is drawn together
  return wait;
}
// What is still waiting is no longer wanted.
export function dropWaiting() { for (const x of queue.splice(0)) x.done(null); }

// Show the picture inside the icon's own svg, in place of the drawing.
export function showPicture(svg, p) {
  hidePicture(svg);
  const cut = document.createElementNS(NS, "svg"), image = document.createElementNS(NS, "image");
  for (const [k, v] of Object.entries({ class: "still", x: -PAD, y: -PAD, width: SIDE, height: SIDE, viewBox: `${p.x} ${p.y} 1 1` })) cut.setAttribute(k, v);
  for (const [k, v] of Object.entries({ href: p.url, width: p.w, height: p.h, preserveAspectRatio: "none" })) image.setAttribute(k, v);
  cut.style.overflow = "hidden"; // the rest of the sheet stays out of sight, whatever the page says about svg
  cut.append(image);
  svg.append(cut);
}
export const hidePicture = (svg) => svg.querySelector(":scope > .still")?.remove();
