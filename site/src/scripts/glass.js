// Liquid glass: a bar that bends what is behind it near its edges, like a thick lens.
// The bend is an SVG displacement filter on the backdrop, which only Chromium browsers draw;
// elsewhere the blur and the bright edge from the stylesheet stand on their own.
const bends = navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium") && !matchMedia("(prefers-reduced-transparency: reduce)").matches;
let count = 0;

export function glass(el, { bend = 34, depth = 22 } = {}) {
  if (!bends) return;
  const id = `lens-${++count}`, NS = "http://www.w3.org/2000/svg";
  const holder = document.createElementNS(NS, "svg");
  holder.setAttribute("class", "lens");
  holder.setAttribute("aria-hidden", "true");
  document.body.append(holder);
  let timer;
  const cut = () => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h) return;
    const r = Math.min(parseFloat(getComputedStyle(el).borderRadius) || 0, h / 2), c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d"), img = g.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      // Distance in from the rounded edge, and which way is out.
      const dx = x + 0.5 - w / 2, dy = y + 0.5 - h / 2, qx = Math.abs(dx) - (w / 2 - r), qy = Math.abs(dy) - (h / 2 - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), out = Math.hypot(ox, oy), inside = r - out - Math.min(Math.max(qx, qy), 0);
      const k = Math.max(0, 1 - inside / depth) ** 2.2, i = (y * w + x) * 4;
      let nx = 0, ny = 0;
      if (out > 0) { nx = (ox / out) * Math.sign(dx); ny = (oy / out) * Math.sign(dy); }
      else if (qx > qy) nx = Math.sign(dx);
      else ny = Math.sign(dy);
      d[i] = 128 - nx * k * 127;
      d[i + 1] = 128 - ny * k * 127;
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    holder.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${bend}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    el.style.setProperty("--lens", `url(#${id})`);
    el.classList.add("bends");
  };
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(cut, 90); }).observe(el);
}
