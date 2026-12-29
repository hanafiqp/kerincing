// Landing page. Icons are imported one by one, so this page never loads the full set.
import { stopAllSounds } from "../../../studio/player.js";
import { mount } from "../../../studio/mount.js";
import { STYLES } from "../../../studio/variants.js";
import handbell from "../../../studio/icons/handbell.js";
import bell from "../../../studio/icons/bell.js";
import airplane from "../../../studio/icons/airplane.js";
import keycard from "../../../studio/icons/keycard.js";
import coffeeCup from "../../../studio/icons/coffee-cup.js";
import croissant from "../../../studio/icons/croissant.js";
import doNotDisturb from "../../../studio/icons/do-not-disturb.js";
import cocktail from "../../../studio/icons/cocktail.js";
import heart from "../../../studio/icons/heart.js";
import star from "../../../studio/icons/star.js";
import bicycle from "../../../studio/icons/bicycle.js";
import beachUmbrella from "../../../studio/icons/beach-umbrella.js";
import sun from "../../../studio/icons/sun.js";
import scissors from "../../../studio/icons/scissors.js";
import luggageCart from "../../../studio/icons/luggage-cart.js";
import guitar from "../../../studio/icons/guitar.js";
import iceCream from "../../../studio/icons/ice-cream.js";
import headphones from "../../../studio/icons/headphones.js";
import deskFan from "../../../studio/icons/desk-fan.js";
import toaster from "../../../studio/icons/toaster.js";
import owl from "../../../studio/icons/owl.js";
import doorbell from "../../../studio/icons/doorbell.js";
import key from "../../../studio/icons/key.js";
import airplaneTakeoff from "../../../studio/icons/airplane-takeoff.js";
import suitcase from "../../../studio/icons/suitcase.js";
import scooter from "../../../studio/icons/scooter.js";
import arrowRight from "../../../studio/icons/arrow-right.js";
import camera from "../../../studio/icons/camera.js";

const $ = (id) => document.getElementById(id);
let soundOn = true;
const put = (el, icon, opts) => mount(el, icon, { size: 40, sound: () => soundOn, ...opts });
const button = (parent, className) => {
  const b = document.createElement("button");
  b.className = className;
  parent.append(b);
  return b;
};

// Hero bell: lives inside the sentence.
const heroBell = document.createElement("span");
heroBell.setAttribute("aria-hidden", "true");
$("heroBell").append(heroBell);
const hero = put(heroBell, handbell, { size: 28 });
hero.svg.style.verticalAlign = "-6px";
// The words play it too, not only the small drawing.
$("heroBell").addEventListener("click", (e) => { if (!heroBell.contains(e.target)) hero.play(); });
put($("brandIcon"), handbell, { size: 26 });

// The pond: a row of icons to press.
for (const icon of [airplane, keycard, coffeeCup, croissant, doNotDisturb, cocktail, heart, star, bicycle, beachUmbrella, sun, scissors, luggageCart, guitar, iceCream, headphones, deskFan, toaster, owl, doorbell, key]) put(button($("pond"), "drop"), icon);

// Card 1: three stories.
for (const icon of [bell, airplaneTakeoff, suitcase]) put(button($("demoMotion"), "chip"), icon);

// Card 2: stereo. One icon far left, one far right; the sound's pan follows the position.
const side = (text) => Object.assign(document.createElement("span"), { className: "lr", textContent: text });
put(button($("demoStereo"), "chip"), scooter);
$("demoStereo").append(side("L"), side("R"));
put(button($("demoStereo"), "chip"), arrowRight);

// Card 3: the same icon in every look.
for (const style of STYLES) {
  const fig = document.createElement("figure");
  put(button(fig, "chip"), camera, { style, size: 34 });
  fig.append(Object.assign(document.createElement("figcaption"), { textContent: style }));
  $("demoLooks").append(fig);
}

const mute = $("mute");
mute.onclick = () => {
  soundOn = !soundOn;
  if (!soundOn) stopAllSounds();
  mute.textContent = soundOn ? "Sound on" : "Sound off";
  mute.setAttribute("aria-label", soundOn ? "Sound is on, press to turn it off" : "Sound is off, press to turn it on");
};

// Copy buttons next to the install commands.
for (const b of document.querySelectorAll("[data-copy]")) {
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = "Copied";
    } catch {
      b.textContent = "Select it";
    }
    setTimeout(() => (b.textContent = "Copy"), 1500);
  };
}
