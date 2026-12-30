import { solid, gloss } from "./kit.js";
const C = { base: "#16A37B", shade: "#0E7557", light: "#D9F7EC", gold: "#FFC23D" };
// A mainboard from above: processor socket, two memory slots beside it, a card slot and a coin cell below.
const BOARD = "M9 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z";
const SOCKET = `x="10" y="10.5" width="15" height="15" rx="2.5"`;
const SLOT = `x="10" y="31.5" width="18.5" height="6.5" rx="2"`;
const RAMS = [30.2, 35.6];
const ram = (x, w = 3) => `<rect x="${x - w / 2 + 1.5}" y="10.5" width="${w}" height="15" rx="${w / 2}"/>`;
const CAP = `cx="35.2" cy="34.7" r="3.4"`;
export default {
  name: "motherboard", label: "Motherboard", group: "AI & hardware", story: "Power runs from socket to slots", color: C.base, accent: C.gold,
  body: "plastic", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C, 1.6)}${gloss(9, 6.6, 12)}
  <path class="dt" d="M17.5 25.5 V31.5 M25 18 H31" fill="none" stroke="${C.light}" stroke-opacity=".5" stroke-width="1.8"/>
  <rect ${SOCKET} fill="${C.light}"/><rect class="dt" x="14" y="14.5" width="7" height="7" rx="1.2" fill="${C.shade}"/>
  <g fill="${C.light}">${RAMS.map((x) => ram(x)).join("")}</g><rect ${SLOT} fill="${C.gold}"/><circle ${CAP} fill="${C.light}"/>
  <rect data-part="p1" ${SOCKET} fill="#FFD65C" opacity="0"/><g data-part="p2" fill="#FFD65C" opacity="0">${RAMS.map((x) => ram(x)).join("")}</g><rect data-part="p3" ${SLOT} fill="#FFF3C4" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><rect class="ko" ${SOCKET}/><rect x="14" y="14.5" width="7" height="7" rx="1.2"/>
  <g>${RAMS.map((x) => ram(x).replace("<rect", `<rect class="ko"`)).join("")}</g><rect class="ko" ${SLOT}/><circle class="ko" ${CAP}/>
  <rect data-part="p1" x="12.5" y="13" width="10" height="10" rx="1.5" opacity="0"/><g data-part="p2" opacity="0">${RAMS.map((x) => ram(x, 1.2)).join("")}</g><rect data-part="p3" x="12" y="33.4" width="14.5" height="2.7" rx="1.2" opacity="0"/>`,
  line: `
  <path class="s" d="${BOARD}"/><rect class="s lt" ${SOCKET}/><rect class="s" x="14.2" y="14.7" width="6.6" height="6.6" rx="1.2"/><path d="M31.5 11.5 V24.5 M37 11.5 V24.5"/><circle class="s lt" ${CAP}/><rect class="s ac" ${SLOT}/>
  <rect data-part="p1" class="lit" x="11" y="11.5" width="13" height="13" rx="1.8" opacity="0"/><g data-part="p2" class="lit" opacity="0">${RAMS.map((x) => ram(x, 2).replace("<rect", `<rect class="lit"`)).join("")}</g><rect data-part="p3" class="lit" x="11" y="32.5" width="16.5" height="4.5" rx="1.4" opacity="0"/>`,
  parts: { p1: null, p2: null, p3: null },
  motion: [{ verb: "light", sequence: ["p1", "p2", "p3"], fill: true, hold: 550, tone: "beep" }],
  pen: { 0: [38, 7.4] },
};
