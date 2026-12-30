// Pairs people look for by name: phone-incoming, truck-check, wallet-plus, smartphone-bluetooth.
// Each takes the icon we already have and adds a mark, only where the pair means something.
export default async ({ add, BASES, from }) => {
  const swing = (sfx, amp = 7, more = {}) => ({ verb: "ring", pivot: [24, 42], amp, cycles: 1, tone: "none", sfx, ...more }), move = (by, sfx, more) => ({ verb: "slide", by, hold: 50, sfx, ...more }), push = (sfx, depth = 2) => ({ verb: "press", depth, sfx });
  const MARK = { settings: "gear", incoming: "down-left", outgoing: "up-right", forwarded: "right", paused: "pause", return: "left", refund: "left", electric: "bolt", charging: "bolt", next: "right", previous: "left", repeat: "sync" };
  const NAME = { up: "arrow-up", down: "arrow-down" };
  // key: the icon's name. base: how it stands and moves. kinds: the marks.
  const set = async (group, key, base, kinds) => {
    if (base) BASES[`${key}*`] = await from(key, { noun: "Hops", ...base });
    for (const k of kinds.split(" ")) add(`${key}-${NAME[k] ?? k}`, group, base ? `${key}*` : key, MARK[k] ?? k);
  };
  const D = "Device actions", C = "Calls & calendar", S = "Orders & delivery", W = "Money actions", H = "Health actions", T = "Travel actions";
  await set(C, "phone", null, "incoming outgoing forwarded paused lock heart search check clock star");
  await set(C, "calendar", null, "next previous up down dollar repeat question bolt share code");

  await set(D, "smartphone", { body: "glass", size: 0.5, noun: "Phone buzzes", step: swing("vibrate", 5, { cycles: 3 }) }, "heart star search code dollar wifi bluetooth charging download warning minus music");
  await set(D, "tablet", { body: "glass", size: 0.8, noun: "Tablet tilts", step: swing("click", 5) }, "check x plus off lock settings");
  await set(D, "laptop", { body: "metal", size: 1.2, noun: "Laptop hops", step: move([0, -2.4], "typing") }, "plus minus lock code search heart settings download play");
  await set(D, "monitor", { body: "glass", size: 1.6, noun: "Screen wakes", step: push("beep", 1.6) }, "minus lock search heart code warning clock wifi");
  await set(D, "terminal", { body: "ui", size: 0.9, noun: "Cursor blinks", step: push("typing", 1.6) }, "plus x check off warning");
  await set(D, "printer", { body: "plastic", size: 1.8, noun: "Printer hums", step: push("motor", 1.6) }, "plus minus warning lock search clock wifi");
  await set(D, "camera", null, "heart star lock search bolt clock up");
  await set(D, "headphones", { body: "plastic", size: 0.5, noun: "Headphones nod", step: swing("music", 6) }, "plus check x bluetooth");
  await set(D, "speaker", { body: "wood", size: 0.9, noun: "Cone thumps", step: push("boot", 1.6) }, "plus x off bluetooth");
  await set(D, "keyboard", { body: "plastic", size: 0.8, noun: "Keys clatter", step: move([0, 1.6], "typing") }, "lock bluetooth check");
  await set(D, "mouse", null, "check bluetooth x lock");
  await set(D, "tv", { body: "plastic", size: 1.8, noun: "Screen flickers", step: push("click", 1.4) }, "off play check x");
  await set(D, "smartwatch", { body: "glass", size: 0.3, noun: "Watch taps the wrist", step: push("beep", 1.8) }, "check x bolt heart off bell");
  await set(D, "hard-drive", { body: "metal", size: 0.9, noun: "Disk spins up", step: push("motor", 1.4) }, "check x lock download upload off warning plus");
  await set(D, "usb-drive", { body: "metal", size: 0.2, noun: "Stick plugs in", step: move([0, 2.4], "click") }, "check x lock plus off");
  await set(D, "sd-card", { body: "plastic", size: 0.15, noun: "Card clicks in", step: move([0, 2], "click") }, "check x lock plus off warning");
  await set(D, "cpu", { body: "metal", size: 0.3, noun: "Chip clicks", step: push("click", 1.4) }, "check x bolt settings off");
  await set(D, "fingerprint", { body: "creature", size: 0.3, noun: "Finger presses", step: push("query", 2) }, "check x lock off plus");
  await set(D, "webhook", { body: "ui", size: 0.8, noun: "Hook tugs", step: swing("clink", 6) }, "check x off plus");
  await set(D, "bulb", null, "settings question bolt x lock heart");

  await set(S, "package", null, "up down heart star clock off warning question return");
  await set(S, "truck", { body: "metal", size: 3, noun: "Truck pulls up", step: move([-3, 0], "engine") }, "check x plus clock off warning search return");
  await set(S, "newspaper", { body: "paper", size: 0.5, noun: "Pages rustle", step: swing("rustle", 5) }, "check plus x search");

  await set(W, "wallet", { body: "leather", size: 0.4, noun: "Wallet flips", step: swing("clasp", 6) }, "plus minus x check lock dollar up down off");
  await set(W, "receipt", { body: "paper", size: 0.3, noun: "Receipt feeds", step: move([0, 2.4], "rustle") }, "percent dollar euro pound check x off refund plus search");
  await set(W, "trophy", { body: "metal", size: 0.8, noun: "Cup is raised", step: move([0, -3], "brass") }, "check plus x lock off");
  await set(W, "shield", null, "bolt code heart star key question dollar clock");

  await set(H, "pill", { body: "plastic", size: 0.1, noun: "Pill rolls", step: swing("rattle", 9, { pivot: [24, 24] }) }, "check plus x off clock");
  await set(H, "syringe", { body: "glass", size: 0.2, noun: "Plunger pushes", step: move([-1.6, 1.6], "squish") }, "check plus x off");
  await set(H, "thermometer", { body: "glass", size: 0.2, noun: "Mercury climbs", step: move([0, -2.4], "bubble") }, "plus minus off check");
  await set(H, "brain", { body: "creature", size: 0.8, noun: "Idea stirs", step: push("squish", 1.6) }, "bolt search lock heart settings");

  await set(T, "car", { body: "metal", size: 2, noun: "Car idles", step: move([-2.4, 0], "engine") }, "plus check x off lock electric warning search heart clock");
  await set(T, "bus", { body: "metal", size: 3.4, noun: "Bus stops", step: move([0, -1.6], "horn") }, "check x clock off");
  await set(T, "bed", { body: "wood", size: 2, noun: "Springs give", step: push("boing", 2) }, "check x plus off");
  await set(T, "passport", { body: "paper", size: 0.3, noun: "Passport opens", step: swing("rustle", 6) }, "check x lock clock plus");
  await set(T, "office-tower", { body: "stone", size: 8, noun: "Lift dings", step: push("chop", 1.4) }, "plus check x search settings");
};
