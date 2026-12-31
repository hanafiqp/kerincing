// Screens: one frame and the lines that divide it. What the icon is about is the part that moves (main, bar and tip).
import { P, R, dot, full, pair, part } from "../kit.mjs";
const BOX = R(5, 6, 38, 36, 5), PHONE = R(11, 4, 26, 40, 6);
const screen = (main, rest = "") => [part("frame", BOX, ...(rest ? [P(rest)] : [])), part("main", main.startsWith("<") ? main : P(main))];
const phone = (main, rest = "") => [part("frame", PHONE, ...(rest ? [P(rest)] : [])), part("main", main.startsWith("<") ? main : P(main))];
const panel = (bar, tip) => [part("frame", BOX), part("bar", P(bar)), part("tip", P(tip))];
const ADD = (...lines) => [pair(part("table", R(4.5, 5.5, 36, 34, 5), P(lines[0])) + part("fresh", P(lines[1])), "plus", { mark: "badge" })];
export default {
  "layout-article": screen("M14 15.5 H34 M14 24 H34 M14 32.5 H25"), "layout-blog": screen("M13.5 14 H34.5", "M5 22 H43 M24 22 V42"),
  "layout-calendar": screen(dot(34, 33.5, 3.6), "M5 16.5 H43") .concat(dot(14, 25), dot(24, 25), dot(34, 25), dot(14, 33.5), dot(24, 33.5)),
  "layout-chat": screen("M28.5 32 H35", "M17 6 V42 M25 16.5 H31.5 M25 24 H35"), "layout-gallery": screen("M12 22 L18.5 15 L23.5 20 L28 15.5 L35.5 22", "M5 29.5 H43 M17.7 29.5 V42 M30.3 29.5 V42"),
  "layout-inbox": screen("M27.5 16 H35 M27.5 24 H35", "M19 6 V42 M5 18 H19 M5 30 H19"), "layout-kanban": [BOX, P("M14.5 15 V33 M33.5 15 V20.5"), part("card", P("M24 15 V26.5"))],
  "layout-login": [part("frame", BOX, dot(24, 15.5, 3.6)), part("main", P("M14.5 25.5 H33.5 M14.5 33.5 H33.5"))],
  "layout-masonry": [part("a1", R(5, 5, 15, 21, 4)), part("a2", R(5, 33.5, 15, 9.5, 4)), part("b1", R(28, 5, 15, 9.5, 4)), part("b2", R(28, 22, 15, 21, 4))],
  "layout-pricing": [part("frame", P("M9.5 11 H8.5 A4 4 0 0 0 4.5 15 V33 A4 4 0 0 0 8.5 37 H9.5"), P("M38.5 11 H39.5 A4 4 0 0 1 43.5 15 V33 A4 4 0 0 1 39.5 37 H38.5")), part("main", R(17, 5, 14, 38, 4))],
  "layout-shop": screen("M15 26 L17 34 H31 L33 26 Z", "M5 17.5 H43"), "layout-stats": screen("M13 34 L20 28 L26.5 32.5 L35 27.5", "M5 19.5 H43 M17.7 6 V19.5 M30.3 6 V19.5"),
  "layout-tabs": screen("M24 6 V17.5", "M5 17.5 H43"), "layout-template": [part("frame", R(5, 5, 38, 11, 4), R(5, 23.5, 12, 19.5, 4)), part("main", R(24.5, 23.5, 18.5, 19.5, 4))], "layout-bento": screen("M5 29 H27", "M27 6 V42 M27 19 H43"), "layout-hero": screen("M14 17.5 H34", "M5 29.5 H43"),
  "layout-header": [part("page", R(5, 23.5, 38, 19.5, 5)), part("head", R(5, 5, 38, 11, 4))], "layout-footer": [part("frame", R(5, 5, 38, 19.5, 5)), part("main", R(5, 32, 38, 11, 4))], "layout-navbar": screen("M26 13 H35", "M5 20 H43").concat(dot(13, 13)), "layout-cards": screen("M24 15.5 V32.5", "M14 15.5 V32.5 M34 15.5 V32.5"),
  "layout-map": screen("M30.5 33.5 C26.6 29.6 24.4 26.8 24.4 22.8 A6.1 6.1 0 0 1 36.6 22.8 C36.6 26.8 34.4 29.6 30.5 33.5 Z", "M16.5 6 V42"),
  "layout-split-diagonal": screen("M41.5 7.5 L6.5 40.5"), "layout-stacked": screen("M5 30 H43", "M5 18 H43"), "layout-three-columns": screen("M30.3 6 V42", "M17.7 6 V42"), "layout-two-thirds": screen("M30.5 6 V42"),
  "layout-timeline": [part("main", dot(12, 10, 4), dot(12, 24, 4), dot(12, 38, 4)), part("frame", P("M23 10 H42 M23 24 H35 M23 38 H42"))],
  "mobile-form": phone("M19 14.5 H29 M19 23 H29").concat(P("M22.5 34.5 H25.5")), "mobile-list": phone("M19 14.5 H29 M19 24 H29 M19 33.5 H29"), "mobile-menu": phone("M27 4 V44"), "mobile-navbar": phone(dot(24, 37.4, 2.4), "M11 30.5 H37"), "mobile-sheet": phone("M11 25.5 H37 M21.5 33.5 H26.5"),
  "modal-window": [BOX, part("dialog", R(14, 15.5, 20, 17, 4))],
  "panel-top": screen("M5 18 H43"), "panel-center": screen("M15.5 6 V42 M32.5 6 V42"), "panel-floating": screen(R(23, 14.5, 12, 19, 3.5)),
  "panel-left-close": panel("M18 6 V42", "M33.5 18.5 L28 24 L33.5 29.5"), "panel-left-open": panel("M18 6 V42", "M28 18.5 L33.5 24 L28 29.5"), "panel-right-close": panel("M30 6 V42", "M14.5 18.5 L20 24 L14.5 29.5"), "panel-right-open": panel("M30 6 V42", "M20 18.5 L14.5 24 L20 29.5"),
  "panel-top-close": panel("M5 17.5 H43", "M18.5 32.5 L24 27 L29.5 32.5"), "panel-top-open": panel("M5 17.5 H43", "M18.5 27 L24 32.5 L29.5 27"), "panel-bottom-close": panel("M5 30.5 H43", "M18.5 15.5 L24 21 L29.5 15.5"), "panel-bottom-open": panel("M5 30.5 H43", "M18.5 21 L24 15.5 L29.5 21"),
  "panels-left-bottom": screen("M18 6 V42 M18 30 H43"), "panels-right-bottom": screen("M30 6 V42 M5 30 H30"), "panels-left-right": screen("M16.5 6 V42 M31.5 6 V42"), "panels-top-bottom": screen("M5 17 H43 M5 31 H43"), "panels-top-left": screen("M5 18 H43 M18 18 V42"),
  "table-cell": screen(full("M12.5 13 H16.5 V17 H12.5 Z"), "M5 24 H43 M24 6 V42"), "table-column": screen("M24 15 V33", "M15.2 6 V42 M32.8 6 V42"), "table-row": screen("M14 24 H34", "M5 15.2 H43 M5 32.8 H43"),
  "table-column-add": ADD("M16.5 5.5 V39.5", "M28.5 5.5 V39.5"), "table-row-add": ADD("M4.5 16.8 H40.5", "M4.5 28.2 H40.5"), "table-filter": screen("M14 26 H34 M20 34 H28", "M5 17.5 H43"), "table-freeze": screen("M18 6 V42", "M18 18 H43 M18 30 H43"),
  "table-header": screen("M14 13 H34", "M5 20 H43 M24 20 V42"), "table-merge": screen("M14.5 15 H33.5", "M5 24 H43 M24 24 V42"), "table-split": screen("M24 6 V24", "M5 24 H43"), "table-pivot": screen("M34 25 V29.5 A4 4 0 0 1 30 33.5 H26", "M5 17 H43 M17 6 V42"), "table-sum": screen("M14 35 H34", "M5 28 H43 M24 6 V28"),
  "accordion-ui": [part("panel", R(5, 5, 38, 21, 5)), part("arrow", P("M18.5 13.5 L24 18.5 L29.5 13.5")), part("second", P("M6 34.5 H42 M6 43 H42"))],
  "dropdown-select": [part("field", R(5, 5, 38, 15, 5), P("M27.5 11 L31 14.5 L34.5 11")), part("menu", P("M6 28 V38 A5 5 0 0 0 11 43 H37 A5 5 0 0 0 42 38 V28 M15 32.5 H33"))],
  "text-input": [P("M20 11.5 H9.5 A5 5 0 0 0 4.5 16.5 V31.5 A5 5 0 0 0 9.5 36.5 H20 M36 11.5 H38.5 A5 5 0 0 1 43.5 16.5 V31.5 A5 5 0 0 1 38.5 36.5 H36"), part("beam", P("M24 6 H32 M28 6 V42 M24 42 H32"))],
  wireframe: [part("all", BOX, P("M7 8 L41 40 M41 8 L7 40"))], spreadsheet: [part("c1", BOX), part("c2", P("M5 18 H43 M5 30 H43")), part("c3", P("M18 6 V42"))],
};
