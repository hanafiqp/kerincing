// An animal's or a person's voice, worked out sample by sample.
//
// Two parts, as in a real throat: vocal folds that open and snap shut once per wave, and the tube
// of throat and mouth they sound through. The tube lifts the pitches it rings at, all the way up, and
// lets the rest through. (Band filters side by side keep only a few bands and lose the rest: that
// sounds like a hand over the microphone.)
//
//   f        pitch in Hz: a number, or points spread evenly over the time
//   tube     length of throat and mouth in cm: cat 8, person 17, dog 18, lion 40
//   mouth    [low, high]: the two resonances the mouth shapes, Hz or points ("ah" 800, 1300; "oo" 350, 800)
//   env      loudness points, evenly spread
//   breath   0..1 air. rough 0..1 folds that rattle. split 0..1 every second wave weaker (growl)
//   tight    0..1 how sharply the folds close: 0 soft and round, 1 brassy
//   vib, am  [times per second, depth 0..1] wobble of pitch, of loudness
// Returns samples; the loudest stretch is always equally loud, whatever the settings.
export function throat(rate, dur, { f = 200, tube = 17, mouth = [500, 1500], env = [0, 1, 0.9, 0], breath = 0.1, rough = 0, split = 0, tight = 0.5, vib, am, square = false }, random = Math.random) {
  const n = Math.max(1, Math.round(dur * rate)), out = new Float32Array(n);
  const at = (v, k) => {
    if (!Array.isArray(v)) return v;
    const i = k * (v.length - 1), a = Math.min(v.length - 2, Math.floor(i));
    return v.length < 2 ? v[0] : v[a] + (v[a + 1] - v[a]) * (i - a);
  };
  // Resonances of a tube closed at one end: odd multiples of c / 4L. The mouth moves the first two;
  // of the rest, those that crowd right above the mouth's own are left out.
  const rings = [mouth[0], mouth[1]], from = Math.max(...[mouth[1]].flat()) * 1.25;
  for (let k = 5; rings.length < 8; k += 2) {
    const hz = (k * 34300) / (4 * tube);
    if (hz > 9500) break;
    if (hz > from) rings.push(hz);
  }
  const m = rings.length, co = new Float64Array(m * 5), mem = new Float64Array(m * 4);
  const share = 0.68 - 0.3 * tight, soft = 1 - Math.exp((-2 * Math.PI * (1500 + 4000 * tight)) / rate);
  let phase = 0, odd = 0, long = 1, loud = 1, smooth = 0, air = 0, last = 0;
  for (let i = 0; i < n; i++) {
    const k = i / n, sec = i / rate;
    if (i % 16 === 0) {
      for (let j = 0; j < m; j++) { // a bell-shaped lift around each resonance
        const hz = Math.min(at(rings[j], k), rate * 0.45), wide = 70 + hz * 0.07 + 60 * breath, up = 10 ** ((j < 2 ? 19 - j * 2 : 11) / 40);
        const w = (2 * Math.PI * hz) / rate, al = (Math.sin(w) * wide) / (2 * hz) * up, a0 = 1 + al / up;
        co[j * 5] = (1 + al * up) / a0;
        co[j * 5 + 1] = (-2 * Math.cos(w)) / a0;
        co[j * 5 + 2] = (1 - al * up) / a0;
        co[j * 5 + 3] = co[j * 5 + 1];
        co[j * 5 + 4] = (1 - al / up) / a0;
      }
    }
    const step = Math.min(0.45, ((at(f, k) * (vib ? 1 + vib[1] * Math.sin(2 * Math.PI * vib[0] * sec) : 1)) / rate) * long);
    phase += step;
    if (phase >= 1) { // a new wave, never quite like the one before
      phase -= 1;
      odd = 1 - odd;
      long = Math.max(0.5, 1 + (0.012 + rough * 0.22) * (random() + random() - 1) + split * 0.08 * (odd ? 1 : -1));
      loud = Math.max(0.1, 1 - split * 0.75 * odd - rough * 0.6 * random());
    }
    // Air pushed out while the folds are open; the snap at the end gives the bright overtones.
    const x = phase / share, open = x < 1;
    let s = square ? (phase < 0.5 ? 0.4 : -0.4) : open ? 2 * x - 3 * x * x : 0;
    if (!square) { // round the snap over two samples, so it does not fold back as grit
      const d = (phase - share) / step;
      if (d > -1 && d < 0) s += ((d + 1) * (d + 1)) / 2;
      else if (d >= 0 && d < 1) s -= ((1 - d) * (1 - d)) / 2;
    }
    smooth += (s * loud - smooth) * soft;
    air += ((random() * 2 - 1) * (open ? 1.1 : 0.35) - air) * 0.22; // breath is soft air, not hiss
    let v = smooth + air * breath;
    for (let j = 0; j < m; j++) {
      const c = j * 5, z = j * 4, y = co[c] * v + co[c + 1] * mem[z] + co[c + 2] * mem[z + 1] - co[c + 3] * mem[z + 2] - co[c + 4] * mem[z + 3];
      mem[z + 1] = mem[z];
      mem[z] = v;
      mem[z + 3] = mem[z + 2];
      mem[z + 2] = y;
      v = y;
    }
    out[i] = (v - last * 0.35) * at(env, k) * (am ? 1 - am[1] * (0.5 + 0.5 * Math.cos(2 * Math.PI * am[0] * sec)) : 1); // leaving the mouth favors the top
    last = v;
  }
  // Same loudness every time, and no click at either end.
  const win = Math.round(rate * 0.04), edge = Math.min(Math.round(rate * 0.004), n >> 1);
  let sum = 0, top = 0;
  for (let i = 0; i < n; i++) {
    sum += out[i] ** 2 - (i >= win ? out[i - win] ** 2 : 0);
    top = Math.max(top, sum);
  }
  const k = 0.3 / Math.sqrt(top / win || 1);
  for (let i = 0; i < n; i++) out[i] *= k * Math.min(1, i / edge, (n - 1 - i) / edge);
  return out;
}
