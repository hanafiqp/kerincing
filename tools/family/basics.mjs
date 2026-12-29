// The plain signs every interface needs: plus, minus, x, check... One fat rounded shape each.
export default ({ icons, disc, box, shades, layer, stack, n, heart, star }) => {
  const turn = (pts, deg, x = 24, y = 24) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([p, q, r]) => [x + (p - x) * c - (q - y) * s, y + (p - x) * s + (q - y) * c, r]); };
  // A polygon with every corner rounded; a point's third number is its own radius.
  const poly = (pts, r = 4) => pts.map((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(p[2] ?? r, la / 2, lb / 2);
    return `${i ? "L" : "M"}${n(p[0] + ((a[0] - p[0]) * k) / la)} ${n(p[1] + ((a[1] - p[1]) * k) / la)} Q${n(p[0])} ${n(p[1])} ${n(p[0] + ((b[0] - p[0]) * k) / lb)} ${n(p[1] + ((b[1] - p[1]) * k) / lb)}`;
  }).join(" ") + " Z";
  // A line w thick through the points, as a polygon. Ends get radius `end`, bends `bend`.
  const thick = (pts, w, end = w * 0.36, bend = 1.2) => {
    const L = [], R = [], unit = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; };
    pts.forEach((p, i) => {
      const a = pts[i - 1], b = pts[i + 1], u = unit(a ?? p, a ? p : b), v = b ? unit(p, b) : u, m = [u[0] + v[0], u[1] + v[1]], l = Math.hypot(...m), d = [m[0] / l, m[1] / l], k = w / 2 / (d[0] * u[0] + d[1] * u[1]), r = a && b ? bend : end;
      L.push([p[0] + d[0] * k, p[1] + d[1] * k, r]); R.push([p[0] - d[0] * k, p[1] - d[1] * k, r]);
    });
    return poly([...L, ...R.reverse()]);
  };
  // k arms from the middle: a plus is 4, an asterisk 6.
  const arms = (k, w, R, rot, x = 24, y = 24) => { const pts = [], inner = w / 2 / Math.sin(Math.PI / k); for (let i = 0; i < k; i++) { pts.push(...turn([[x + R, y - w / 2, w * 0.36], [x + R, y + w / 2, w * 0.36]], rot + (360 / k) * i, x, y), ...turn([[x + inner, y, 1.2]], rot + (360 / k) * (i + 0.5), x, y)); } return poly(pts); };
  const ngon = (k, R, rot, r, y = 24) => poly(Array.from({ length: k }, (_, i) => turn([[24 + R, y]], rot + (360 / k) * i, 24, y)[0]), r);
  const bow = (x, y, r, a, b, steps = 12) => Array.from({ length: steps + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / steps) * Math.PI) / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
  const tint = (l) => ({ ...l, line: l.line.replaceAll('class="s"', 'class="s ac"') });
  const flat = (name, d, C, o) => layer(name, C, { main: d, ...o });
  const add = (name, label, story, color, size, parts, motion, more = {}, body = "ui") => {
    const d = stack(...parts.map((p) => p[1]));
    icons[name] = { name, label, group: "Basics", story, color, ...more, body, size, svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${d.svg}</svg>`, glyph: d.glyph, line: d.line, parts: Object.fromEntries(parts.map((p) => [p[0], null])), motion };
  };
  const one = (name, label, story, color, size, d, motion, body) => add(name, label, story, color, size, [["sign", flat("sign", d, shades(color))]], [motion].flat(), {}, body);
  const M = [24, 24], Y = "#FFC83D";

  one("plus", "Plus", "Spins once and clicks into place", "#5B7CFF", 0.8, arms(4, 11.4, 19.6, 0), { verb: "spin", part: "sign", pivot: M, turns: 1, duration: 560, sfx: "add" });
  one("minus", "Minus", "Slides aside and back", "#FF8F4A", 1.1, box(4.4, 18.2, 39.2, 11.6, 4.6), { verb: "slide", part: "sign", by: [-5, 0], hold: 80, sfx: "remove" });
  one("x", "X", "Shakes its head", "#FF5263", 0.7, arms(4, 11.4, 21.6, 45), { verb: "ring", part: "sign", pivot: M, style: "rattle", amp: 15, cycles: 3, tone: "none", sfx: "deny" });
  one("check", "Check", "Lands with a cheer", "#2FC274", 0.9, thick([[7, 25.6], [18.6, 36.4], [41, 12.6]], 11), { verb: "pop", part: "sign", scale: 1.2, sfx: "success" });
  { const a = flat("one", thick([[4.6, 26], [13, 34.4], [29.4, 14.4]], 7.6), shades("#2FC274")), b = tint(flat("two", thick([[17.4, 30], [22.2, 34.4], [42.4, 14.4]], 7.6), shades("#3F9BFF")));
    add("check-double", "Check double", "One tick lands, then the other", "#2FC274", 0.6, [["two", b], ["one", a]], [{ verb: "pop", part: "one", scale: 1.2, sfx: "click" }, { verb: "pop", part: "two", scale: 1.2, delay: 190, sfx: "success" }], { accent: "#3F9BFF", glass: { front: ["one"], back: ["two"] } }); }
  { const C = shades("#8B6CFF"), D = shades(Y);
    add("divide", "Divide", "Dots hop over the bar", "#8B6CFF", 0.8, [["bar", flat("bar", box(4.4, 19, 39.2, 10, 4.2), C)], ["up", tint(flat("up", disc(24, 9.6, 5.6), D))], ["down", tint(flat("down", disc(24, 38.4, 5.6), D))]], [{ verb: "slide", part: "up", by: [0, -4], hold: 40, sfx: "chirp" }, { verb: "slide", part: "down", by: [0, 4], hold: 40, delay: 120, sfx: "none" }], { accent: Y });
    add("percent", "Percent", "Both rings pop", "#8B6CFF", 1.2, [["slash", flat("slash", thick([[11, 40], [37, 8]], 8), C)], ["ringA", tint(flat("ringA", disc(12.4, 13, 8.4), D, { lt: [disc(12.4, 13, 3)] }))], ["ringB", tint(flat("ringB", disc(35.6, 35, 8.4), D, { lt: [disc(35.6, 35, 3)] }))]], [{ verb: "pop", part: "ringA", scale: 1.22, sfx: "coin" }, { verb: "pop", part: "ringB", scale: 1.22, delay: 140, sfx: "none" }], { accent: Y, glass: { front: ["ringA", "ringB"], back: ["slash"] } }); }
  { const C = shades("#16B8C4"); add("equal", "Equal", "The bars line up", "#16B8C4", 1, [["top", flat("top", box(5, 11, 38, 10.4, 4.2), C)], ["low", flat("low", box(5, 26.6, 38, 10.4, 4.2), C)]], [{ verb: "slide", part: "top", by: [-5, 0], hold: 60, sfx: "click" }, { verb: "slide", part: "low", by: [5, 0], hold: 60, material: "switch" }]); }
  one("slash", "Slash", "Cuts across", "#FF6FA5", 0.8, thick([[13, 41], [35, 7]], 10.4), { verb: "ring", part: "sign", pivot: M, amp: 16, cycles: 2, tone: "none", sfx: "snip" });
  one("asterisk", "Asterisk", "Twirls and twinkles", "#FF6FA5", 0.7, arms(6, 9.6, 20.4, 30), { verb: "spin", part: "sign", pivot: M, turns: 1, duration: 760, sfx: "sparkle" });
  { const r = 11.2, dx = 10.1, y = 24, h = Math.sqrt(r * r - dx * dx), d = `M24 ${n(y - h)} A${r} ${r} 0 1 1 24 ${n(y + h)} A${r} ${r} 0 1 1 24 ${n(y - h)} Z`;
    one("infinity", "Infinity", "Rocks round and round", "#7A6BFF", 1.3, d, { verb: "ring", part: "sign", pivot: M, amp: 14, cycles: 3, tone: "none", sfx: "whistle" });
    const C = shades("#7A6BFF"), drop = (s) => `M${n(24 + s * 5)} 24 L${n(24 + s * 9.6)} 20 A4.6 4.6 0 1 ${s > 0 ? 1 : 0} ${n(24 + s * 9.6)} 28 Z`, holes = [drop(-1), drop(1)], l = layer("sign", C, { main: d, lt: holes });
    icons.infinity.svg = `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${l.svg}</svg>`; icons.infinity.glyph = l.glyph; icons.infinity.line = l.line; }
  const dotted = (name, label, story, color, size, d, y, motion) => { const C = shades(color); icons[name] = null; add(name, label, story, color, size, [["sign", flat("sign", d, C)], ["dot", flat("dot", disc(24, y, 5.6), C)]], motion); };
  dotted("question-mark", "Question mark", "Tilts and wonders", "#9B6BFF", 0.8, thick([...bow(24, 15.4, 9, -170, 48), [24.4, 25], [24, 29.6]], 9.4, 3.2, 0.6), 39.4, [{ verb: "ring", part: "sign", pivot: [24, 34], amp: 13, cycles: 2, tone: "none", sfx: "query" }, { verb: "pop", part: "dot", scale: 1.2, delay: 160, sfx: "none" }]);
  dotted("exclamation-mark", "Exclamation mark", "Jumps up in alarm", "#FF8A3D", 0.8, poly([[17.4, 3.6], [30.6, 3.6], [28.4, 29.4], [19.6, 29.4]], 4), 39.4, [{ verb: "slide", part: "sign", by: [0, -3], hold: 50, sfx: "alert" }, { verb: "pop", part: "dot", scale: 1.25, delay: 120, sfx: "none" }]);
  { const C = shades("#2FC274"), s = thick([...bow(24, 17.6, 6.9, -24, -270, 14), ...bow(24, 31.2, 6.7, -90, 156, 14).slice(1)], 7.4, 2.8, 0.4);
    add("dollar-sign", "Dollar sign", "Flips like a coin", "#2FC274", 0.4, [["sign", { ...stack(layer("", C, { main: [box(20.6, 1.8, 6.8, 11, 2.6), box(20.6, 35.4, 6.8, 11, 2.6)] }), layer("", C, { main: s })) }]], [{ verb: "pop", part: "sign", scale: 1.16, sfx: "coin" }]);
    for (const l of ["glyph", "line"]) icons["dollar-sign"][l] = `<g data-part="sign">${icons["dollar-sign"][l]}</g>`;
    icons["dollar-sign"].svg = icons["dollar-sign"].svg.replace(/(<svg[^>]*>)(.*)<\/svg>/s, '$1<g data-part="sign">$2</g></svg>'); }

  one("circle", "Circle", "Pops like a bubble", "#3F9BFF", 1, disc(24, 24, 19.4), { verb: "pop", part: "sign", scale: 1.12, sfx: "boing" });
  one("square", "Square", "Tips onto a corner", "#FF8F4A", 1, box(6, 6, 36, 36, 7), { verb: "ring", part: "sign", pivot: M, amp: 14, cycles: 1, tone: "none" }, "wood");
  icons.square.motion[0].sfx = "chop";
  one("triangle", "Triangle", "Rings like the instrument", "#FFB020", 0.6, ngon(3, 24.6, -90, 7, 28), { verb: "ring", part: "sign", pivot: [24, 5], amp: 9, cycles: 3, tone: "bell", pitch: 1760 }, "metal");
  one("hexagon", "Hexagon", "Turns like a nut", "#FFC021", 1.2, ngon(6, 21.4, -90, 5), { verb: "spin", part: "sign", pivot: M, turns: 1, duration: 800, sfx: "jingle" });
  one("rhombus", "Rhombus", "Glints", "#FF6FA5", 0.7, ngon(4, 22, 0, 6), { verb: "pop", part: "sign", scale: 1.14, sfx: "clink" }, "glass");

  { const C = shades("#5865F2"), at = [9.6, 24, 38.4]; add("more-vertical", "More vertical", "Dots bounce from top to bottom", "#5865F2", 0.7, at.map((y, i) => [`dot${i + 1}`, flat(`dot${i + 1}`, disc(24, y, 5.4), C)]), at.map((_, i) => ({ verb: "slide", part: `dot${i + 1}`, by: [4, 0], hold: 20, delay: i * 90, sfx: i ? "none" : "beep" })), { glass: { front: ["dot1", "dot2", "dot3"] } }); }
  { const C = shades("#5865F2"), D = shades(Y), rows = [[11, 32], [24, 15], [37, 29]];
    add("sliders", "Sliders", "Knobs slide to a new setting", "#5865F2", 0.9, [["tracks", flat("tracks", "", C, {})], ...rows.map(([y, x], i) => [`knob${i + 1}`, tint(flat(`knob${i + 1}`, disc(x, y, 5.9), D))])], rows.map(([, x], i) => ({ verb: "slide", part: `knob${i + 1}`, by: [x > 24 ? -9 : 9, 0], hold: 120, delay: i * 110, ...(i ? { material: "switch" } : { sfx: "click" }) })), { accent: Y, glass: { front: ["knob1", "knob2", "knob3"], back: ["tracks"] } });
    const t = layer("tracks", C, { main: rows.map(([y]) => box(4.4, y - 2.9, 39.2, 5.8, 2.9)) }), k = stack(...rows.map(([y, x], i) => tint(layer(`knob${i + 1}`, D, { main: disc(x, y, 5.9) }))));
    Object.assign(icons.sliders, { svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${t.svg}${k.svg}</svg>`, glyph: t.glyph + k.glyph, line: `<g data-part="tracks"><path d="${rows.map(([y]) => `M5 ${y} H43`).join(" ")}"/></g>${k.line}` }); }
  { const C = shades("#2FA8F0"), f = disc(24, 24, 19.6), h = [thick([[24, 26], [24, 12]], 4, 1.6), thick([[22.6, 24], [32.6, 29.4]], 4, 1.6)];
    add("clock", "Clock", "Hands tick round", "#2FA8F0", 0.8, [["face", flat("face", f, C)]], [{ verb: "spin", part: "hands", pivot: M, style: "tick", step: 60, steps: 6 }], {}, "metal");
    const i = icons.clock; i.parts.hands = "face";
    i.svg = i.svg.replace("</g></svg>", `<g data-part="hands"><path d="M24 24 V12.6 M24 24 L32.4 28.8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g></svg>`);
    i.glyph = i.glyph.replace(/<\/g>$/, `<g data-part="hands">${h.map((d) => `<path class="ko" d="${d}"/>`).join("")}</g></g>`);
    i.line = i.line.replace(/<\/g>$/, `<g data-part="hands"><path d="M24 12.6 V24 L32.4 28.8"/></g></g>`); }
  { const C = shades("#FF5263"), P = shades("#8C99AA"), cloth = "M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z";
    add("flag", "Flag", "Waves in the wind", "#FF5263", 1.2, [["cloth", flat("cloth", cloth, C)], ["pole", tint(flat("pole", box(5.4, 3.4, 6.4, 41.2, 3), P))]], [{ verb: "ring", part: "cloth", pivot: [9, 18], amp: 8, cycles: 3, tone: "none", sfx: "rustle" }], { accent: "#8C99AA", glass: { front: ["cloth"], back: ["pole"] } }, "cloth"); }
  { const C = shades("#2FC274"), D = shades(Y); add("power", "Power", "Presses in and boots up", "#2FC274", 0.7, [["ring", flat("ring", thick(bow(24, 26, 15, -52, 232, 26), 8.4, 3.4, 0.3), C)], ["bar", tint(flat("bar", box(19.6, 3.6, 8.8, 20.4, 3.8), D))]], [{ verb: "press", part: "bar", depth: 4, sfx: "boot" }, { verb: "pop", part: "ring", scale: 1.08, delay: 120, sfx: "none" }], { accent: Y, glass: { front: ["ring"], back: ["bar"] } }, "plastic"); }
  { const C = shades("#FF8F4A"), key = "M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z", bars = [thick([[21.4, 17], [34.6, 31]], 4.4, 1.8), thick([[34.6, 17], [21.4, 31]], 4.4, 1.8)];
    add("backspace", "Backspace", "Knocks back one letter", "#FF8F4A", 0.7, [["key", flat("key", key, C, { ko: bars.map((d) => `<path class="ko" d="${d}"/>`).join(""), dt: `<path d="M21.6 17.6 L34 30.4 M34 17.6 L21.6 30.4"/>`, detail: `<path d="M21.6 17.6 L34 30.4 M34 17.6 L21.6 30.4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` })]], [{ verb: "slide", part: "key", by: [-5, 0], hold: 30, sfx: "typing" }], {}, "plastic"); }
  { const C = shades("#3F9BFF"), D = shades(Y), frame = box(4, 7, 40, 34, 6), hills = "M9.4 33.4 L17 23.6 Q18.6 21.8 20.4 23.4 L25.4 28 L29.4 23.8 Q31 22.2 32.6 23.8 L38.6 30.6 V32.6 A3 3 0 0 1 35.6 35.6 H11.4 Q8.2 35.6 9.4 33.4 Z", sun = disc(14.4, 16.4, 3.9);
    const f = layer("frame", C, { main: frame, lt: [hills] }), s = layer("sun", D, { main: sun });
    add("image", "Image", "Sun hops over the hills", "#3F9BFF", 0.8, [["frame", f], ["sun", { svg: s.svg, glyph: `<g data-part="sun"><path class="ko" d="${sun}"/></g>`, line: s.line.replace('class="s"', 'class="s ac"') }]], [{ verb: "slide", part: "sun", by: [17, 0], hold: 160, sfx: "shutter" }], { accent: Y }, "paper"); }
  { const C = shades("#B07A4F"), lid = box(3.6, 6, 40.8, 11.6, 3.6), body = "M7 16 H41 V38 A4 4 0 0 1 37 42 H11 A4 4 0 0 1 7 38 Z", slot = box(18, 22.6, 12, 5.4, 2.7);
    add("archive", "Archive", "Lid lifts, box shuts", "#B07A4F", 1.4, [["box", flat("box", body, C, { lt: [slot] })], ["lid", tint(flat("lid", lid, shades("#FFB35C")))]], [{ verb: "slide", part: "lid", by: [0, -4], hold: 220, material: "drawer" }], { accent: "#FFB35C", glass: { front: ["box"], back: ["lid"] } }, "paper"); }
};
