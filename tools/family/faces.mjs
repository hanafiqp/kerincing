// Faces: one round head, many moods.
import { n, disc, box, poly, bow, heart, star, thick } from "./shape.mjs";
import { swing, shake, hop, push, pop, spin } from "./thing.mjs";

export default ({ things }) => {
  const put = things("Faces"), Y = "#FFC533", INK = "#5B3306", HEAD = disc(24, 24, 20.4);
  const two = (f) => [f(16.4, -1), f(31.6, 1)].flat(), L = { cc: INK, w: 3.4 };
  // Eyes and mouths. Each returns { cut, dots, m }.
  const dots = (y = 19.4, r = 2.9) => ({ dots: two((x) => [[x, y, r]]) }), shut = (up) => ({ cut: two((x) => [bow(x, up ? 21.4 : 17.6, 3.8, up ? -165 : 15, up ? -15 : 165, 8)]) }), flat = (y = 19.6) => ({ cut: two((x) => [[[x - 3.2, y], [x + 3.2, y]]]) });
  const cross = () => ({ cut: two((x) => [[[x - 2.8, 16.8], [x + 2.8, 22.4]], [[x + 2.8, 16.8], [x - 2.8, 22.4]]]) });
  const smile = (r = 9.4, y = 26) => ({ cut: [bow(24, y, r, 155, 25, 12)] }), frown = (r = 8.4, y = 38) => ({ cut: [bow(24, y, r, 210, 330, 12)] }), line = (a, b) => ({ cut: [[a, b]] });
  const OPEN = "M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z", oh = (r = 4.2, y = 32) => ({ dots: [[24, y, r]] });
  const solidMouth = (d) => ({ shape: d });
  const face = (name, story, size, eyes, mouth, motion, { color = Y, extra = {}, under = {}, brows } = {}) => {
    const look = ({ shape, ...q }) => (shape ? { ...L, ...q, dark: [shape].flat() } : { ...L, ...q });
    put(`face-${name}`, story, color, "creature", size, { ...under, head: HEAD, eyes: look(eyes), ...(brows && { brows: { ...L, cut: brows } }), mouth: look(mouth), ...extra }, motion);
  };
  const eye = (o) => ({ part: "eyes", ...o }), mouth = (o) => ({ part: "mouth", ...o });
  const blink = (delay = 0) => ({ verb: "open", part: "eyes", hinge: [24, 19.4], mode: "fold", fold: 0.15, hold: 30, material: "soft", sfx: "none", delay });

  face("smile", "Blinks and beams", 1, dots(), smile(), [swing("chirp", 7), blink(120)]);
  face("grin", "Grins from ear to ear", 1.1, dots(17.8), solidMouth(OPEN), [pop("bubble", 1.1), blink(160)]);
  face("laugh", "Shakes with laughter", 1.2, shut(true), solidMouth(OPEN), [shake("cheer", 7)]);
  face("wink", "Winks at you", 0.9, { dots: [[16.4, 19.4, 2.9]], cut: [bow(31.6, 21, 3.8, -165, -15, 8)] }, smile(), [swing("click", 9, [24, 42], { cycles: 1 }), pop("none", 1.15, eye({ delay: 90 }))]);
  face("sad", "Sinks and sighs", 1, dots(20.4), frown(), [hop("wind", [0, 3], { hold: 260 })], { color: "#6FB1FF" });
  face("neutral", "Looks left, looks right", 1, dots(), line([16.4, 32], [31.6, 32]), [hop("click", [-2.6, 0], eye({ hold: 160 })), hop("none", [2.6, 0], eye({ hold: 160, delay: 460 }))]);
  face("angry", "Trembles with anger", 1.3, dots(21.6, 2.7), frown(7.4, 38.4), [shake("growl", 5)], { color: "#FF6B5E", brows: [[[11.6, 13.6], [19.8, 17.4]], [[36.4, 13.6], [28.2, 17.4]]] });
  face("surprised", "Jumps with a gasp", 0.8, dots(18, 3), oh(5), [hop("pop", [0, -4]), pop("none", 1.25, mouth({ delay: 120 }))]);
  face("crying", "A tear rolls down", 0.9, shut(false), frown(7, 38.6), [swing("rain", 5, [24, 42]), hop("drop", [0, 7], { part: "tear", hold: 120, delay: 140 })], { color: "#6FB1FF", extra: { tear: { m: "M36.6 22.4 A1.4 1.4 0 0 1 38.9 22.4 C41.4 25.8 43.4 28.4 43.4 31.2 A5.7 5.7 0 0 1 32 31.2 C32 28.4 34 25.8 36.6 22.4 Z", c: "#2F7BFF" } } });
  face("cool", "Drops the shades and nods", 1, {}, smile(8, 27.4), [hop("click", [0, 3], { part: "shades", hold: 260 }), swing("music", 6, [24, 42], { delay: 80 })], { extra: { shades: { m: [box(6.6, 13.4, 15.8, 11.4, 5), box(25.6, 13.4, 15.8, 11.4, 5), box(18, 14.4, 12, 4, 2)], c: "#4B5BD6" } } });
  face("love", "Hearts beat in its eyes", 0.9, {}, smile(9, 26.6), [{ verb: "pop", part: "hearts", scale: 1.2, tone: "beat", beats: 2, gap: 200 }], { extra: { hearts: { m: two((x) => [heart(x, 18.8, 0.92)]), c: "#FF4D7D" } } });
  face("starstruck", "Stars twinkle in its eyes", 0.8, {}, solidMouth(OPEN), [pop("sparkle", 1.2, { part: "stars", beats: 2, gap: 200 })], { extra: { stars: { m: two((x) => [star(x, 18, 7)]), c: "#FF8A2B" } } });
  face("nerd", "Pushes its glasses up", 0.9, dots(19.6, 2.4), smile(7, 29), [hop("squeak", [0, -2.4], { part: "specs", hold: 160 })], { extra: { specs: { m: two((x) => [`${disc(x, 19.6, 7.4)} M${n(x)} 14.8 A4.8 4.8 0 1 1 ${n(x)} 24.4 A4.8 4.8 0 1 1 ${n(x)} 14.8 Z`]), c: "#4B5BD6" } } });
  face("confused", "Tilts and wonders", 1, dots(), { cut: [[[16.6, 34], [20.4, 31], [24.6, 33.2], [31.6, 30.2]]] }, [swing("query", 13, [24, 40], { cycles: 1 })]);
  face("tongue", "Sticks its tongue out", 0.8, { dots: [[16.4, 19, 2.9]], cut: [bow(31.6, 21, 3.8, -165, -15, 8)] }, smile(9.4, 25), [hop("slurp", [0, 2.6], { part: "tongue", hold: 140 }), swing("none", 5)], { extra: { tongue: { m: "M22.4 34.6 H32 V38.4 A4.8 4.8 0 0 1 22.4 38.4 Z", c: "#FF5C8A" } } });
  face("kiss", "Blows a kiss", 0.8, { dots: [[15.4, 19, 2.9]], cut: [bow(29.6, 21, 3.6, -165, -15, 8)] }, { cut: [[...bow(21.4, 29.4, 2.4, -120, 80, 6), ...bow(21.4, 34, 2.4, -80, 120, 6)]] }, [hop("pop", [4, -4], { part: "heart", hold: 160 })], { extra: { heart: { m: heart(36.4, 34, 1.24), c: "#FF4D7D" } } });
  face("dizzy", "Spins till it sees crosses", 1, cross(), oh(4.6, 33), [spin("whistle", 1, [24, 24], { duration: 1100 })]);
  face("silent", "Zips its mouth shut", 0.9, dots(), { cut: [[[14.6, 32], [33.4, 32]], ...[18.4, 24, 29.6].map((x) => [[x, 29.2], [x, 34.8]])], w: 3 }, [hop("~zip", [2, 0], mouth({ hold: 120 }))]);
  face("annoyed", "Rolls its eyes", 1.1, { cut: two((x) => [[[x - 4, 17.4], [x + 4, 17.4]]]), dots: two((x) => [[x + 1.2, 20.6, 2.6]]) }, line([18, 33], [30, 31]), [hop("buzz", [2.6, 0], eye({ hold: 300 }))], { color: "#FFA940" });
  face("nervous", "Teeth chatter", 0.9, dots(18), { cut: [[[13.4, 31], [17.6, 34], [21.8, 31], [26.2, 34], [30.4, 31], [34.6, 34]]], w: 3 }, [shake("rattle", 3.6, [24, 24])]);
  face("sleeping", "Breathes in, breathes out", 1.2, shut(false), oh(3.4, 32.4), [pop("wind", 1.05, { beats: 2, gap: 520 }), hop("none", [2, -4], { part: "zed", hold: 380 })], { color: "#9C8CFF", extra: { zed: { m: thick([[33, 4.6], [43.4, 4.6], [33, 15.4], [43.4, 15.4]], 4.4, 1.8, 0.6), c: "#4B5BD6" } } });
  face("party", "Blows a party horn", 0.8, shut(true), smile(8, 27), [swing("trumpet", 8, [24, 42]), swing("none", 9, [24, 14], { part: "hat" })], { extra: { hat: { m: poly([[24, 0.8], [33.4, 12.6], [14.6, 12.6]], 2.2), c: "#FF4D9D" } } });
  face("baby", "Sucks its pacifier", 0.6, dots(20, 2.7), { cut: [] }, [pop("bubble", 1.12, { part: "pacifier", beats: 2, gap: 220 }), swing("none", 7, [24, 9], { part: "curl" })], { extra: { pacifier: { m: [box(15.4, 28.6, 17.2, 8, 4), `${disc(24, 39, 5.4)} M24 36.2 A2.8 2.8 0 1 0 24 41.8 A2.8 2.8 0 1 0 24 36.2 Z`], c: "#38B6FF" }, curl: { m: [thick([[24, 9.4], [26.4, 6.6], [25.6, 3.4], [22.4, 3], [21.4, 5.4], [23.2, 6.6]], 3, 1.4)], c: Y } } });
  face("angel", "Halo floats up", 0.8, shut(true), smile(8, 27), [hop("strum", [0, -2], { part: "halo", hold: 260 })], { extra: { halo: { m: "M24 1.4 C32 1.4 37.4 3.4 37.4 6.4 C37.4 9.4 32 11.4 24 11.4 C16 11.4 10.6 9.4 10.6 6.4 C10.6 3.4 16 1.4 24 1.4 Z M24 5 C19.6 5 16 5.4 16 6.4 C16 7.4 19.6 7.8 24 7.8 C28.4 7.8 32 7.4 32 6.4 C32 5.4 28.4 5 24 5 Z", c: "#38B6FF" } } });
  face("devil", "Horns wiggle", 1.2, dots(21, 2.7), smile(9, 27.4), [shake("fire", 5, [24, 40])], { color: "#B06BFF", brows: [[[11.6, 15], [19, 18]], [[36.4, 15], [29, 18]]], under: { horns: { m: ["M5.4 2.8 C5 8 7.4 12.8 13 15.6 L20 6.8 C13.6 8 9 6.4 5.4 2.8 Z", "M42.6 2.8 C43 8 40.6 12.8 35 15.6 L28 6.8 C34.4 8 39 6.4 42.6 2.8 Z"], c: "#FF4D5E" } } });
  face("blush", "Cheeks glow", 0.9, shut(true), smile(6.4, 28), [pop("sparkle", 1.3, { part: "cheeks", beats: 2, gap: 220 })], { extra: { cheeks: { m: [disc(10.8, 28, 4.2), disc(37.2, 28, 4.2)], c: "#FF7DA0" } } });
  face("cowboy", "Tips its hat", 1.1, dots(23), smile(8, 28), [hop("neigh", [0, -3], { part: "hat", hold: 160 })], { extra: { hat: { m: ["M2.6 11.4 A2.4 2.4 0 0 1 5.6 9.6 C10 11 13 11.4 15 11.2 L16.6 4 A3.4 3.4 0 0 1 20.6 1.4 L24 2.2 L27.4 1.4 A3.4 3.4 0 0 1 31.4 4 L33 11.2 C35 11.4 38 11 42.4 9.6 A2.4 2.4 0 0 1 45.4 11.4 C42.6 16.4 34 18.6 24 18.6 C14 18.6 5.4 16.4 2.6 11.4 Z"], c: "#A9662F" } } });
  face("pirate", "Flips its patch and growls", 1.2, { dots: [[16.4, 20, 2.9]] }, smile(8.4, 26.6), [swing("arr", 6, [24, 42]), hop("click", [0, -2], { part: "patch", delay: 120 })], { extra: { patch: { m: [thick([[8, 8.6], [40.6, 17]], 3.4, 1.4), "M25.6 15.4 L38.8 18.4 C38.6 24.4 35.4 26.8 31.8 26.4 C27.6 26 25 21.4 25.6 15.4 Z"], c: "#4A4F73" } } });
  face("sick", "Burps a green bubble", 1.1, cross(), { cut: [[[16.4, 33.4], [20.2, 31], [24, 33.4], [27.8, 31], [31.6, 33.4]]] }, [shake("croak", 4, [24, 24])], { color: "#8CCB3F" });
  face("hot", "Pants in the heat", 1.1, flat(18.6), solidMouth(OPEN), [hop("slurp", [0, 2], mouth({ hold: 160 })), hop("drop", [0, 5], { part: "sweat", delay: 160 })], { color: "#FF7A4A", extra: { sweat: { m: "M38.8 5.6 A1.4 1.4 0 0 1 41.2 5.6 C43.6 9 45.2 11 45.2 13.6 A5.2 5.2 0 0 1 34.8 13.6 C34.8 11 36.4 9 38.8 5.6 Z", c: "#38B6FF" } } });
  face("cold", "Shivers", 1, dots(18), { cut: [[[13.6, 32], [34.4, 32]], ...[17.4, 21.8, 26.2, 30.6].map((x) => [[x, 29.4], [x, 34.6]])], w: 2.8 }, [shake("ice", 4, [24, 24])], { color: "#5CC8F5" });
  face("rich", "Coins ring in its eyes", 0.7, {}, solidMouth(OPEN), [pop("coin", 1.2, { part: "coins", beats: 2, gap: 190 })], { extra: { coins: { m: two((x) => [disc(x, 18, 6.4)]), c: "#2FC274", cut: two((x) => [[[x, 15], [x, 21]]]), w: 3, cc: "#fff" } } });
  face("monocle", "Raises one eyebrow", 1, dots(21.6, 2.4), line([17.6, 33.4], [30.4, 33.4]), [hop("query", [0, -2.4], { part: "brows", hold: 220 })], { brows: [bow(31.6, 14, 6, -140, -40, 7)], extra: { glass: { m: `${disc(31.6, 21.6, 7.6)} M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z`, c: "#B9743F" } } });
  face("robot", "Boots up and beeps", 1, {}, { cut: [[[15.6, 33], [32.4, 33]]] }, [push("boot"), pop("beep", 1.12, { part: "visor", delay: 160 })], { color: "#8FA3BF", extra: { visor: { m: box(8, 13.6, 32, 12, 6), c: "#2FA8F0", dots: two((x) => [[x, 19.6, 2.6]]), cc: "#fff" } } });
  face("clown", "Honks its nose", 0.9, shut(true), smile(9.6, 26.4), [pop("horn", 1.3, { part: "nose" })], { extra: { nose: { m: disc(24, 25.4, 5), c: "#FF4D5E" } } });
  face("alien", "Blinks its huge eyes", 0.9, { shape: ["M9.6 17.4 C15.4 16.6 20.6 20.6 21.4 27 C14.6 27.4 9.8 23.8 9.6 17.4 Z", "M38.4 17.4 C32.6 16.6 27.4 20.6 26.6 27 C33.4 27.4 38.2 23.8 38.4 17.4 Z"] }, line([20.6, 35], [27.4, 35]), [swing("reed", 8), blink(140)], { color: "#6CCB5F" });
};
