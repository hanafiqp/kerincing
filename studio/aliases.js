// Other names people type for an icon. Search finds them, and `npx kerincing add trash` copies trash-can.
// One name belongs to one icon here; a name that is itself an icon does not go in.
const also = {
  "plus": "add new create", "minus": "subtract remove-one", "x": "close cancel cross dismiss times x-mark", "check": "done ok tick yes confirm", "check-double": "read-receipt seen",
  "trash-can": "trash delete remove bin garbage trash-2", "trash-bin": "recycle-bin", "delete-file": "remove-file", "add-file": "new-file file-plus", "backspace": "erase delete-left",
  "settings-gear": "settings gear cog preferences options", "sliders": "adjust tune controls settings-2 sliders-horizontal", "menu-burger": "menu hamburger nav", "more-dots": "more more-horizontal ellipsis dots dots-horizontal", "more-vertical": "kebab options-menu ellipsis-vertical kebab-menu dots-vertical",
  "pencil-edit": "edit pencil write rename pencil-line", "copy-pages": "copy duplicate clone", "clipboard-paste": "paste", "scissors": "cut", "save-disk": "save floppy", "link-chain": "link url hyperlink link-2", "external-link": "open-in-new", "paperclip": "attachment attach",
  "eye-open": "eye show view visible preview", "eye-closed": "eye-off hide hidden invisible", "padlock": "lock secure", "lock-open": "unlock", "password-field": "password lock-password",
  "envelope": "mail email", "document": "file page", "send-plane": "send submit", "inbox-tray": "inbox", "chat-bubble": "message chat comment", "chat-group": "conversation", "bell-notification": "notification alert bell-ring",
  "price-tag": "tag label", "archive": "archive-box storage", "filter-funnel": "filter filters funnel", "search": "find magnifier lookup", "user": "account profile person avatar guest customer", "users": "people", "user-group": "team members", "user-plus": "add-user invite", "user-x": "remove-user",
  "log-in": "login sign-in signin", "log-out": "logout sign-out signout exit", "globe": "language world web internet", "image": "picture photo img", "video-camera": "video", "microphone": "mic", "mute": "volume-off volume-x silent", "volume": "sound audio speaker-on", "play-button": "play", "skip-forward": "next step-forward skip", "rewind": "skip-back previous",
  "loader-spinner": "loader loading spinner loader-circle", "refresh": "reload refresh-cw", "undo": "revert undo-2", "sync": "synchronize", "fullscreen": "expand", "chevron-expand": "unfold", "swap-vertical": "swap arrows-up-down", "arrow-left-right": "swap-horizontal exchange arrows-right-left", "move-drag": "move", "drag-handle": "grip grip-vertical grip-horizontal reorder",
  "layout-grid": "grid apps", "layout-list": "list", "layout-sidebar": "sidebar", "layout-dashboard": "dashboard", "code-brackets": "code", "bug": "issue debug", "lightning": "thunder", "zap": "bolt lightning-bolt", "bulb": "lightbulb idea", "bot": "robot assistant", "book": "docs manual", "briefcase": "work job", "sticky-note": "note", "diamond": "gem premium gemstone", "badge": "seal", "badge-check": "verified",
  "braces": "curly-brackets", "parentheses": "round-brackets", "rupiah-sign": "rupiah idr", "euro-sign": "euro eur currency-euro", "pound-sign": "pound gbp currency-pound", "yen-sign": "yen jpy currency-yen", "bitcoin-sign": "bitcoin btc", "cent-sign": "cent", "less-than": "lt", "greater-than": "gt", "square-root": "sqrt root", "sigma": "sum total",
  "crescent": "moon-shape", "teardrop": "drop", "oval": "ellipse", "ring-shape": "donut-shape", "arrows-out": "maximize-all", "arrows-in": "shrink", "rotate-right": "rotate-cw rotate-clockwise", "rotate-left": "rotate-ccw", "sort-ascending": "sort-asc", "sort-descending": "sort-desc", "arrow-to-top": "arrow-up-to-line", "arrow-to-bottom": "arrow-down-to-line", "record-circle": "dot-circle radio-on", "hash-tag": "hash number-sign hashtag numbers", "at-sign": "at",
  "shopping-cart": "cart basket checkout", "cart-add": "cart-plus add-to-cart shopping-cart-plus", "calendar-add": "calendar-plus", "credit-card": "card payment pay", "wallet": "billing", "gift-wrap": "gift present", "dollar-sign": "dollar money price currency currency-dollar", "discount-percent": "sale discount",
  "info-circle": "info information about", "help-circle": "help support faq question-mark-circle", "warning-triangle": "warning caution danger triangle-exclamation", "alert-circle": "error exclamation-circle", "ban": "forbidden block not-allowed", "check-circle": "success", "question-mark": "question", "exclamation-mark": "exclamation important",
  "unpin": "pin-off", "link-broken": "link-off unlink", "map-pin": "location pin-location place marker", "smartphone": "mobile cellphone", "laptop": "notebook-computer", "monitor": "desktop screen display computer", "wifi": "wireless", "terminal": "console shell cli", "deploy-rocket": "rocket launch", "stopwatch": "timer", "checkbox": "tick-box", "star": "favorite rate", "heart": "like love", "rhombus": "diamond-shape", "divide": "division", "x-circle": "close-circle x-mark-circle cancel-circle", "plus-circle": "add-circle", "minus-circle": "remove-circle",
  "activity-pulse": "activity", "airplane": "plane", "airplane-landing": "landing plane-landing", "airplane-takeoff": "takeoff plane-takeoff", "alarm-clock": "alarm", "bajaj": "tuk-tuk", "bar-chart": "chart chart-column chart-bar", "bathtub": "bath", "beach-umbrella": "parasol vacation",
  "bed": "bed-double", "beer-keg": "keg", "beer-mug": "beer", "binary-code": "binary", "birthday-cake": "cake", "brick-stack": "brick bricks", "browser-window": "app-window", "bus": "bus-front",
  "cable-usb": "usb", "calendar": "calendar-days", "car": "car-front", "caramel-pudding": "pudding", "cereal-bowl": "cereal", "churros": "churro", "city-dome": "dome", "city-skyline": "buildings",
  "closed-umbrella": "umbrella-closed", "coffee-cup": "coffee", "coins-stack": "coins", "cooking-pot": "cooking", "cricket-bat": "cricket", "crossed-swords": "swords", "cutlery": "utensils fork-knife", "desk-lamp": "lamp", "door": "door-closed",
  "dumbbell": "weight gym", "eyedropper": "pipette", "eyeglasses": "glasses", "film-reel": "film film-strip", "flame": "fire", "flowchart": "diagram", "folder": "folder-closed",
  "folding-fan": "fan-hand", "forest": "trees", "fruit-tart": "tart", "fuel-pump": "fuel", "grapes": "grape", "greek-temple": "landmark", "hand-stop": "hand", "heart-broken": "heart-crack broken-heart",
  "hex-nut": "nut", "history-clock": "history", "home": "house home-page", "hotel-building": "hotel", "hydro-dam": "dam", "ice-cream": "ice-cream-cone", "ice-cream-sundae": "sundae", "id-badge": "id-card", "kanban": "board",
  "life-buoy": "lifebuoy", "log": "logs", "magic-wand": "wand", "mic-off": "microphone-off", "milk-carton": "milk", "mittens": "mitten", "mug": "cup", "music-note": "music",
  "network-nodes": "network", "northern-lights": "aurora", "office-tower": "building building-2", "onigiri": "rice-ball", "paint-brush": "brush paintbrush", "paw-print": "paw", "picture-frame": "frame", "pill": "pills",
  "pizza-slice": "pizza slice", "planet-earth": "earth", "planet-saturn": "planet", "puzzle-piece": "puzzle", "restaurant-front": "restaurant", "rolling-suitcase": "luggage", "route-line": "route", "rugby-ball": "rugby",
  "rupee-sign": "currency-rupee", "safe-box": "vault safe", "scan": "focus", "scan-barcode": "barcode-scan", "scan-qr": "scan-qr-code", "screen-share": "screencast", "seedling": "sprout",
  "share": "share-2", "shield-warning": "shield-exclamation", "ship-wheel": "wheel", "shop-front": "store shop", "signal-bars": "signal", "signature-line": "signature", "soup-bowl": "soup", "sparkles": "stars",
  "stage-microphone": "karaoke-mic", "suspenders": "suspender", "t-shirt": "shirt", "target-arrow": "target-board bullseye dartboard target", "text-bold": "bold", "text-italic": "italic", "text-strikethrough": "strikethrough", "text-underline": "underline",
  "theater-masks": "theater", "thermometer": "temperature", "timeline": "timeline-steps", "toggle-off": "toggle-left", "toggle-on": "toggle-right toggle switch", "train": "train-front", "tram": "tram-front", "user-circle": "circle-user-round",
  "vinyl-record": "vinyl disc", "wine-glass": "wine", "wooden-crate": "crate", "workflow": "automation", 
  "airplane-off": "plane-off", "car-engine": "engine", "cart-minus": "shopping-cart-minus", "coffee-cup-off": "coffee-off", "columns-2": "columns", "command-key": "command", "contacts-book": "contact", "cursor-hand": "pointer", "file-text": "document-text",
  "flame-off": "fire-off", "folder-download": "folder-down", "folder-tree": "folders", "folder-upload": "folder-up", "forward-mail": "forward", "gps-crosshair": "locate-fixed gps crosshair locate", "heading-one": "heading", "heart-rate": "heart-pulse", 
  "line-chart": "graph chart-line line-graph", "medal": "award", "music-note-off": "music-off", "person-swimming": "swimming", "power-plug": "plug", "presentation-chart": "presentation", "rows-2": "rows", "scales-justice": "scale", "section-sign": "section",
  "sticky-notes": "notes", "tablet": "device-tablet", "wifi-router": "router", "wine-glass-off": "wine-off",
  "arrow-reply-all": "reply-all", "cloud-fog": "haze", "doghouse": "dog-house", "face-scan": "face-id facial-recognition scan-face", "fishbowl": "aquarium", "gauge": "speedometer", "gender-female": "venus", "gender-male": "mars", "guitar-amp": "amplifier",
  "ice-pop": "popsicle", "list-number": "list-ordered", "medal-podium": "podium", "paper-shredder": "shredder", "potted-plant": "plant-pot", "puppet-strings": "marionette", "sheriff-badge": "sheriff", "shower": "shower-head", "sneaker": "sport-shoe",
  "table-merge": "table-cells-merge", "table-split": "table-cells-split", "treble-clef": "clef-treble", "wood-pallet": "pallet", "wool-ball": "yarn-ball",
  "arrow-right-to-line": "arrow-blocked", "chart-gantt": "gantt-chart gantt", "chart-org": "org-chart org hierarchy", "diploma": "certificate certificate-seal", "download-circle": "save-circle", "face-sad": "sad-circle", "face-smile": "smile-circle smile", "list-check": "list-checks", "noodles": "noodle-bowl",
  "radioactive": "radiation", "reply": "arrow-reply", "sandals": "flip-flops", "shop-basket": "shopping-basket", "signpost": "street-sign", "toast-slice": "toast", "windup-key": "wind-up-key", "wine-barrel": "barrel",
  "edit-square": "square-pen compose", "road-sign-arrow-right": "directions turn-right",
  "keycard": "key-card", "parking-sign": "parking", "pie-chart": "chart-pie", "printer": "print", "banknote": "cash", "bell": "concierge-bell bell-concierge service-bell reception-bell", "first-aid-kit": "first-aid", "trending-up": "trend-up", "trending-down": "trend-down", "ram-stick": "ram memory", "api-key": "api", "calendar-check": "booking reservation", "broom": "housekeeping cleaning", "swimming-pool": "pool", "elevator": "lift", "washing-machine": "laundry", "file-zip": "zip", "file-csv": "csv", "clipboard-check": "checklist", "power": "power-off", "ai-sparkles": "ai", "aircon": "air-conditioner ac",
};
export const ALIASES = Object.fromEntries(Object.entries(also).map(([name, words]) => [name, words.split(" ")]));
// Other icon sets put the words in another order or shorten them: circle-plus, house-plus, image-up.
const SWAPS = [[/^(.+)-(circle|square|octagon)$/, "$2-$1"], [/^home-/, "house-"], [/^alarm-/, "alarm-clock-"], [/^bag-/, "shopping-bag-"], [/^filter-/, "funnel-"], [/^bulb-/, "lightbulb-"], [/^(\w+(?:-\w+)?)-arrow-(up|down)$/, "$1-$2"], [/-settings$/, "-cog"], [/-edit$/, "-pen"], [/-question$/, "-question-mark"]];
export const swapsOf = (name) => (name === "alarm-clock" ? [] : SWAPS.filter(([from]) => from.test(name) && name !== "filter-funnel").map(([from, to]) => name.replace(from, to)));
// Icons that are simple already: their simple version would be the same picture, so there is none, and "clock-simple" means the clock.
// To add or take away names: tools/plain/README.md.
export const SIMPLE_ALREADY = new Set(`
  activity-circle alert-circle alert-octagon align-center align-justify align-left align-right arrow-big-down arrow-big-left arrow-big-right
  arrow-big-up arrow-down-circle arrow-down-left-circle arrow-down-right-circle arrow-left-circle arrow-right-circle arrow-up-circle
  arrow-up-left-circle arrow-up-right-circle asterisk-circle backspace badge-anchor badge-arrow-down badge-arrow-up badge-bolt badge-book
  badge-briefcase badge-camera badge-cancel badge-check badge-crown badge-dollar badge-eye badge-flame badge-gift badge-globe badge-heart badge-info
  badge-leaf badge-like badge-lock badge-minus badge-moon badge-percent badge-plus badge-question badge-settings badge-star badge-sun badge-tag
  badge-target badge-trophy badge-user badge-warning badge-x bell-circle bluetooth-circle bolt-circle bolt-hexagon book-circle bookmark-circle
  caret-down caret-left caret-right caret-up chat-bubble chat-circle chat-square check-circle check-hexagon check-octagon checkbox chevron-down-circle
  chevron-left-circle chevron-right-circle chevron-up-circle chevrons-down-circle chevrons-left-circle chevrons-right-circle chevrons-up-circle circle
  clock cloud-check cloud-circle cloud-x code-circle code-hexagon columns-2 columns-3 copy-circle copy-square crosshair-circle crosshair-square
  cursor-circle cursor-square discount-percent divide-circle document dollar-circle download-circle drop-circle droplet edit-circle equal-circle
  euro-circle external-circle external-square eye-open face-sad face-smile fast-forward-circle fast-forward-square file-chart file-code file-text
  film-reel filter-circle filter-funnel filter-square flag-circle flame-circle folder-circle gamepad hash-circle headphones-circle headphones-square
  heart heart-circle heart-hexagon heart-rate help-circle hexagon home-circle home-hexagon info-circle info-hexagon info-octagon key-circle
  layers-circle layers-square layout-center leaf-circle life-buoy like-circle like-square link-circle list-bullet list-circle list-square lock-circle
  lock-hexagon log-in-circle log-in-square log-out-circle log-out-square mail-circle maximize-circle menu-circle message-check message-heart
  message-plus message-question message-text message-x mic-circle mic-square minimize-circle minus-circle minus-hexagon minus-octagon minus-square
  moon-circle more-circle music-circle not-equal-circle not-equal-square parking-sign pause pause-hexagon pause-octagon percent-circle phone-circle
  pi-circle pi-square pie-square play-circle play-hexagon plug-circle plus-circle plus-hexagon plus-minus-circle plus-minus-square plus-octagon
  pound-circle power-circle question-hexagon question-octagon quote record-circle redo-circle redo-square refresh-circle rewind rewind-circle
  rewind-square rhombus road-sign-arrow-down road-sign-arrow-left road-sign-arrow-right road-sign-arrow-up road-sign-bed road-sign-bus road-sign-cancel
  road-sign-car road-sign-check road-sign-coffee road-sign-food road-sign-info road-sign-minus road-sign-percent road-sign-plus road-sign-question
  road-sign-train road-sign-warning road-sign-x rows-2 rows-3 rupiah-circle rupiah-square search-circle search-hexagon send-circle send-square server
  settings-gear settings-hexagon shield-check shield-circle shield-lock shield-warning shield-x sigma-circle sigma-square slash-circle sliders-square
  sort-circle speaker square stairs star star-circle star-hexagon stop-circle subtitles tag-circle terminal terminal-circle text-box-bottom-center
  text-box-bottom-left text-box-bottom-right text-box-middle-center text-box-middle-left text-box-middle-right text-box-top-center text-box-top-left
  text-box-top-right text-circle toggle-on trash-circle trend-down-circle trend-down-square trend-up-circle trend-up-square triangle undo-circle
  undo-square upload-circle user-circle user-hexagon video-camera volume warning-hexagon wifi-circle x-circle x-hexagon x-octagon x-square yen-circle
  yen-square zap
`.trim().split(/\s+/));
const tailed = (names) => names.map((a) => `${a}-simple`);
// A simple icon goes by the other names of its icon too: "delete-simple" is the trash-can-simple.
export const aliasesOf = (name) => {
  if (name.endsWith("-simple")) return tailed(aliasesOf(name.slice(0, -7)));
  const own = [...(ALIASES[name] ?? []), ...swapsOf(name)];
  return SIMPLE_ALREADY.has(name) ? [...own, ...tailed([name, ...own])] : own;
};

// All the words an icon can be found by, and whether what someone typed matches them.
// One or two letters must start a word, or "x" would find every box and text.
export const wordsOf = (i) => ` ${i.name} ${i.name.replaceAll("-", " ")} ${i.label} ${i.group} ${i.story} ${aliasesOf(i.name).join(" ")}`.toLowerCase();
export const matches = (words, typed) => typed.toLowerCase().split(/\s+/).filter(Boolean).every((w) => words.includes(w.length < 3 ? ` ${w}` : w));
