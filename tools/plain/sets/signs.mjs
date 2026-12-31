// Signs: a plus, an arrow, a check. Their line drawing is plain already, so it is used as it is (plain: true).
import { P, dot, part, R } from "../kit.mjs";
const SAME = `
  plus minus x check check-double equal not-equal approximate plus-minus greater-than less-than greater-equal less-equal slash tilde infinity asterisk
  ampersand square-root sigma pi omega alpha beta delta lambda mu phi theta integral element-of empty-set union-set intersect-set subset-of
  function-sign superscript subscript parentheses brackets braces pilcrow quote copyright registered pound-sign yen-sign cent-sign rupiah-sign
  bitcoin-sign ethereum-sign baht-sign cedi-sign dong-sign franc-sign lira-sign naira-sign peso-sign ruble-sign rupee-sign shekel-sign taka-sign
  won-sign circle square triangle hexagon rhombus plus-square minus-square x-square backspace menu-burger chevron-expand arrow-big-down-dashed
  arrow-big-down arrow-big-left-dashed arrow-big-left arrow-big-right-dashed arrow-big-right arrow-big-up-dashed arrow-big-up arrow-curve-down
  arrow-curve-up arrow-dashed arrow-down-double arrow-down-from-line arrow-down-left arrow-down-right arrow-down-thin arrow-down-to-dot arrow-down
  arrow-elbow-left arrow-elbow-right arrow-enter arrow-exit arrow-left-double arrow-left-from-line arrow-left-right arrow-left-thin arrow-left-to-line
  arrow-left arrow-reply-all arrow-right-double arrow-right-from-line arrow-right-thin arrow-right-to-line arrow-right arrow-share arrow-split
  arrow-stairs-down arrow-stairs-up arrow-target arrow-to-bottom arrow-to-top arrow-up-double arrow-up-from-dot arrow-up-from-line arrow-up-left
  arrow-up-right arrow-up-thin arrow-up arrows-cycle arrows-down arrows-exchange-diagonal arrows-from-axis-horizontal arrows-from-axis-vertical
  arrows-in arrows-left arrows-merge arrows-out arrows-right arrows-split arrows-to-axis-horizontal arrows-to-axis-vertical arrows-up caret-down
  caret-left caret-right caret-up chevron-down chevron-first chevron-last chevron-left chevron-right chevron-up chevrons-down-up chevrons-down
  chevrons-from-axis-horizontal chevrons-from-axis-vertical chevrons-left-right chevrons-left chevrons-right-left chevrons-right
  chevrons-to-axis-horizontal chevrons-to-axis-vertical chevrons-up corner-down-left corner-down-right corner-left-down corner-left-up
  corner-right-down corner-right-up corner-up-left corner-up-right move-diagonal-2 move-diagonal move-horizontal move-vertical redo resize-height
  resize-width rotate-left rotate-right sort-1-9 sort-9-1 sort-a-z sort-ascending sort-descending sort-z-a swap-vertical u-turn-down u-turn-left
  u-turn-right u-turn-up undo refresh repeat shuffle activity-circle arrow-down-circle arrow-down-left-circle arrow-down-right-circle
  arrow-left-circle arrow-right-circle arrow-up-circle arrow-up-left-circle arrow-up-right-circle asterisk-circle bell-circle bluetooth-circle
  bolt-circle book-circle bookmark-circle chat-circle chevron-down-circle chevron-left-circle chevron-right-circle chevron-up-circle
  chevrons-down-circle chevrons-left-circle chevrons-right-circle chevrons-up-circle cloud-circle code-circle copy-circle crosshair-circle
  cursor-circle divide-circle dollar-circle download-circle drop-circle edit-circle equal-circle euro-circle external-circle fast-forward-circle
  filter-circle flag-circle flame-circle folder-circle hash-circle headphones-circle heart-circle home-circle key-circle layers-circle leaf-circle
  like-circle link-circle list-circle lock-circle log-in-circle log-out-circle mail-circle maximize-circle menu-circle mic-circle minimize-circle
  moon-circle more-circle music-circle not-equal-circle percent-circle phone-circle pi-circle play-circle plug-circle plus-minus-circle pound-circle
  power-circle redo-circle refresh-circle rewind-circle rupiah-circle search-circle send-circle shield-circle sigma-circle slash-circle sort-circle
  star-circle stop-circle tag-circle terminal-circle text-circle trash-circle trend-down-circle trend-up-circle undo-circle upload-circle wifi-circle
  yen-circle alert-circle check-circle minus-circle plus-circle x-circle help-circle info-circle chat-square copy-square crosshair-square
  cursor-square external-square fast-forward-square filter-square headphones-square layers-square like-square list-square log-in-square log-out-square
  mic-square not-equal-square pi-square pie-square plus-minus-square redo-square rewind-square rupiah-square send-square sigma-square sliders-square
  trend-down-square trend-up-square undo-square yen-square alert-octagon align-left align-center align-right align-justify  layout-columns
  layout-rows layout-center panel-left panel-right panel-bottom   text-underline text-strikethrough subtitles list-bullet
  picture-in-picture equalizer cast text-box-bottom-center text-box-bottom-left text-box-bottom-right text-box-middle-center text-box-middle-left
  text-box-middle-right text-box-top-center text-box-top-left text-box-top-right
`.trim().split(/\s+/);

export default {
  ...Object.fromEntries(SAME.map((name) => [name, true])),
  "question-mark": [part("sign", P("M15 15.5 C15 10.2 19 7 24 7 C29.2 7 33 10.3 33 15 C33 21.4 24 21.8 24 30")), part("dot", dot(24, 39, 2.8))],
  "exclamation-mark": [part("sign", P("M24 7 V29")), part("dot", dot(24, 39, 2.8))],
  divide: [part("bar", P("M7 24 H41")), part("up", dot(24, 11.5, 3)), part("down", dot(24, 36.5, 3))],
  "more-vertical": [part("dot1", dot(24, 10, 3.2)), part("dot2", dot(24, 24, 3.2)), part("dot3", dot(24, 38, 3.2))],
  "text-bold": [part("letter", P("M14 8 H25 A8 8 0 0 1 25 24 H14 Z M14 24 H27 A8 8 0 0 1 27 40 H14 Z"))],
  "grid-2x2": [part("one", R(5, 5, 14.5, 14.5, 3.5)), part("rest", R(28.5, 5, 14.5, 14.5, 3.5), R(5, 28.5, 14.5, 14.5, 3.5), R(28.5, 28.5, 14.5, 14.5, 3.5))],
  "grid-3x3": [part("one", R(4.5, 4.5, 8, 8, 2)), part("rest", ...[4.5, 20, 35.5].flatMap((y) => [4.5, 20, 35.5].map((x) => [x, y])).slice(1).map(([x, y]) => R(x, y, 8, 8, 2)))],
  "columns-3": [4.5, 20, 35.5].map((x, i) => part(`c${i + 1}`, R(x, 6, 8, 36, 3))),
  "text-italic": [part("letter", P("M20 8 H35 M13 40 H28 M28 8 L20 40"))],
};
