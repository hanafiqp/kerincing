// Other names people type for an icon. Search finds them, and `npx kerincing add trash` copies trash-can.
// One name belongs to one icon here; a name that is itself an icon does not go in.
const also = {
  "plus": "add new create", "minus": "subtract remove-one", "x": "close cancel cross dismiss times", "check": "done ok tick yes confirm", "check-double": "read-receipt seen",
  "trash-can": "trash delete remove bin garbage", "trash-bin": "recycle-bin", "delete-file": "remove-file", "add-file": "new-file", "backspace": "erase delete-left",
  "settings-gear": "settings gear cog preferences options", "sliders": "adjust tune controls", "menu-burger": "menu hamburger nav", "more-dots": "more more-horizontal ellipsis dots", "more-vertical": "kebab options-menu",
  "pencil-edit": "edit pencil write rename", "copy-pages": "copy duplicate clone", "clipboard-paste": "paste", "scissors": "cut", "save-disk": "save floppy", "link-chain": "link url hyperlink", "external-link": "open-in-new", "paperclip": "attachment attach",
  "eye-open": "eye show view visible preview", "eye-closed": "eye-off hide hidden invisible", "padlock": "lock secure", "lock-open": "unlock", "password-field": "password",
  "envelope": "mail email", "document": "file page", "send-plane": "send submit", "inbox-tray": "inbox", "chat-bubble": "message chat comment", "chat-group": "conversation", "bell-notification": "notification alert bell-ring",
  "price-tag": "tag label", "archive": "archive-box storage", "filter-funnel": "filter", "search": "find magnifier lookup", "user": "account profile person avatar", "users": "people", "user-group": "team members", "user-plus": "add-user invite", "user-x": "remove-user",
  "log-in": "login sign-in signin", "log-out": "logout sign-out signout exit", "globe": "language world web internet", "image": "picture photo img", "video-camera": "video", "microphone": "mic", "mute": "volume-off volume-x silent", "volume": "sound audio speaker-on", "play-button": "play", "skip-forward": "next", "rewind": "skip-back previous",
  "loader-spinner": "loader loading spinner", "refresh": "reload rotate-cw", "undo": "rotate-ccw revert", "sync": "synchronize", "fullscreen": "expand", "chevron-expand": "unfold", "swap-vertical": "swap", "arrow-left-right": "swap-horizontal exchange", "move-drag": "move", "drag-handle": "grip",
  "layout-grid": "grid apps", "layout-list": "list", "layout-sidebar": "sidebar", "layout-dashboard": "dashboard", "code-brackets": "code", "bug": "issue debug", "lightning": "zap bolt flash", "hash-tag": "hash number-sign", "at-sign": "at",
  "shopping-cart": "cart basket checkout", "cart-add": "cart-plus add-to-cart", "calendar-add": "calendar-plus", "credit-card": "card payment pay", "wallet": "billing", "gift-wrap": "gift present", "dollar-sign": "dollar money price currency", "discount-percent": "sale discount",
  "info-circle": "info information about", "help-circle": "help support faq", "warning-triangle": "warning caution danger", "alert-circle": "error", "ban": "forbidden block not-allowed", "check-circle": "success", "question-mark": "question", "exclamation-mark": "exclamation important",
  "map-pin": "location pin-location place marker", "smartphone": "mobile cell", "computer-mouse": "mouse", "laptop": "notebook-computer", "monitor": "desktop screen display", "wifi": "wireless", "terminal": "console shell cli", "deploy-rocket": "rocket launch", "stopwatch": "timer", "checkbox": "check-square", "star": "favorite rate", "heart": "like love", "rhombus": "diamond-shape", "divide": "division", "x-circle": "close-circle cancel-circle", "plus-circle": "add-circle", "minus-circle": "remove-circle",
};
export const ALIASES = Object.fromEntries(Object.entries(also).map(([name, words]) => [name, words.split(" ")]));
export const aliasesOf = (name) => ALIASES[name] ?? [];

// All the words an icon can be found by, and whether what someone typed matches them.
// One or two letters must start a word, or "x" would find every box and text.
export const wordsOf = (i) => ` ${i.name} ${i.name.replaceAll("-", " ")} ${i.label} ${i.group} ${i.story} ${aliasesOf(i.name).join(" ")}`.toLowerCase();
export const matches = (words, typed) => typed.toLowerCase().split(/\s+/).filter(Boolean).every((w) => words.includes(w.length < 3 ? ` ${w}` : w));
