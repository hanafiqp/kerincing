import { solid } from "./kit.js";
const C = { base: "#FF5148", shade: "#D3332C", light: "#FFE6DE", hand: "#7A1C17" };
const LEAF = { base: "#4CB944", shade: "#2F8F2E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Tomato kitchen timer: a squat red tomato, green leaf cap and stalk on top, a wind-up dial on the front.
const BODY = "M24 13 C34 13 42 18.5 42 28 C42 37 34.5 43 24 43 C13.5 43 6 37 6 28 C6 18.5 14 13 24 13 Z";
const LEAVES = "M24 9.5 L27.6 12.6 L33 11.8 L30.4 15.2 L33.4 18.4 L28 17.6 L24 20 L20 17.6 L14.6 18.4 L17.6 15.2 L15 11.8 L20.4 12.6 Z";
const STALK = `x="22.7" y="4.5" width="2.6" height="7" rx="1.3"`;
const FACE = disc(24, 29.5, 8.5);
export default {
  name: "kitchen-timer", label: "Kitchen timer", group: "Time", story: "Dial winds round, bell rattles: ding!", color: C.base, accent: LEAF.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="timer">
    ${solid(BODY, C)}
    <path class="hl" d="M11 24 A13 11 0 0 1 17 17.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
    <rect ${STALK} fill="${LEAF.shade}"/>
    <path d="${LEAVES}" fill="${LEAF.base}"/>
    <path d="${FACE}" fill="${C.light}"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<rect class="dt" x="23.2" y="22.3" width="1.6" height="2.2" rx=".8" fill="${C.shade}" transform="rotate(${a} 24 29.5)"/>`).join("")}
    <path data-part="hand" d="M24 29.5 V23.2" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="29.5" r="2.2" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="timer">
    <rect ${STALK}/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="gap" d="${LEAVES}"/><path d="${LEAVES}"/>
    <path class="ko" d="${FACE}"/>
    <rect data-part="hand" x="22.8" y="22.8" width="2.4" height="7.9" rx="1.2"/><circle cx="24" cy="29.5" r="2.2"/></g>`,
  line: `
  <g data-part="timer">
    <path class="s" d="${BODY}"/>
    <rect class="s ac" ${STALK}/><path class="s ac" d="${LEAVES}"/>
    <path class="s lt" d="${FACE}"/>
    <path data-part="hand" d="M24 29.5 V24"/><circle class="dot" cx="24" cy="29.5" r="2"/></g>`,
  parts: { timer: null, hand: "timer" },
  motion: [
    { verb: "spin", part: "hand", pivot: [24, 29.5], turns: 1, duration: 800, sound: "whirr" },
    { verb: "ring", part: "timer", pivot: [24, 43], style: "rattle", amp: 5, tone: "bell", pitch: 2350, delay: 1050 },
  ],
  pen: { 0: [18.2, 7.3], 1: "M24 5.8 L24 10.2" },
};
