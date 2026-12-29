// The icons the landing page shows. It loads only these; the studio loads the whole set.
import accordion from "../../studio/icons/accordion.js";
import alarm_clock from "../../studio/icons/alarm-clock.js";
import angklung from "../../studio/icons/angklung.js";
import bajaj from "../../studio/icons/bajaj.js";
import balloon from "../../studio/icons/balloon.js";
import becak from "../../studio/icons/becak.js";
import bell from "../../studio/icons/bell.js";
import bicycle from "../../studio/icons/bicycle.js";
import burger from "../../studio/icons/burger.js";
import butterfly from "../../studio/icons/butterfly.js";
import cactus from "../../studio/icons/cactus.js";
import camera from "../../studio/icons/camera.js";
import cat from "../../studio/icons/cat.js";
import cherry from "../../studio/icons/cherry.js";
import chili_pepper from "../../studio/icons/chili-pepper.js";
import coffee_cup from "../../studio/icons/coffee-cup.js";
import compass from "../../studio/icons/compass.js";
import croissant from "../../studio/icons/croissant.js";
import dice from "../../studio/icons/dice.js";
import donut from "../../studio/icons/donut.js";
import drone from "../../studio/icons/drone.js";
import drum from "../../studio/icons/drum.js";
import earbuds from "../../studio/icons/earbuds.js";
import envelope from "../../studio/icons/envelope.js";
import flower from "../../studio/icons/flower.js";
import game_console from "../../studio/icons/game-console.js";
import gift_card from "../../studio/icons/gift-card.js";
import gong from "../../studio/icons/gong.js";
import guitar from "../../studio/icons/guitar.js";
import harp from "../../studio/icons/harp.js";
import heart from "../../studio/icons/heart.js";
import helicopter from "../../studio/icons/helicopter.js";
import home from "../../studio/icons/home.js";
import hot_air_balloon from "../../studio/icons/hot-air-balloon.js";
import hourglass from "../../studio/icons/hourglass.js";
import ice_cream from "../../studio/icons/ice-cream.js";
import kerincing from "../../studio/icons/kerincing.js";
import keris from "../../studio/icons/keris.js";
import key from "../../studio/icons/key.js";
import kite from "../../studio/icons/kite.js";
import lantern from "../../studio/icons/lantern.js";
import lightning from "../../studio/icons/lightning.js";
import magic_wand from "../../studio/icons/magic-wand.js";
import monas from "../../studio/icons/monas.js";
import moon from "../../studio/icons/moon.js";
import mushroom from "../../studio/icons/mushroom.js";
import owl from "../../studio/icons/owl.js";
import padlock from "../../studio/icons/padlock.js";
import penguin from "../../studio/icons/penguin.js";
import piano from "../../studio/icons/piano.js";
import popcorn from "../../studio/icons/popcorn.js";
import projector from "../../studio/icons/projector.js";
import rainbow from "../../studio/icons/rainbow.js";
import rice_bowl from "../../studio/icons/rice-bowl.js";
import sailboat from "../../studio/icons/sailboat.js";
import satay from "../../studio/icons/satay.js";
import saxophone from "../../studio/icons/saxophone.js";
import scooter from "../../studio/icons/scooter.js";
import smartwatch from "../../studio/icons/smartwatch.js";
import snail from "../../studio/icons/snail.js";
import steak from "../../studio/icons/steak.js";
import tea_cup from "../../studio/icons/tea-cup.js";
import train from "../../studio/icons/train.js";
import trophy from "../../studio/icons/trophy.js";
import trumpet from "../../studio/icons/trumpet.js";
import umbrella from "../../studio/icons/umbrella.js";
import violin from "../../studio/icons/violin.js";

export const icons = Object.fromEntries([
  accordion, alarm_clock, angklung, bajaj, balloon, becak, bell, bicycle, burger, butterfly, cactus, camera, cat, cherry, chili_pepper, coffee_cup, compass, croissant, dice, donut, drone, drum, earbuds, envelope, flower, game_console, gift_card, gong, guitar, harp, heart, helicopter, home, hot_air_balloon, hourglass, ice_cream, kerincing, keris, key, kite, lantern, lightning, magic_wand, monas, moon, mushroom, owl, padlock, penguin, piano, popcorn, projector, rainbow, rice_bowl, sailboat, satay, saxophone, scooter, smartwatch, snail, steak, tea_cup, train, trophy, trumpet, umbrella, violin,
].map((i) => [i.name, i]));

// Round the top of the page.
export const wheel = ["becak", "gong", "bajaj", "angklung", "kite", "butterfly", "coffee-cup", "camera", "umbrella", "satay", "key", "balloon", "guitar", "home", "lightning", "snail", "ice-cream", "bicycle", "lantern", "cat", "padlock", "drum", "rice-bowl", "hourglass", "sailboat", "mushroom", "gift-card", "piano", "rainbow", "alarm-clock", "chili-pepper", "train", "heart", "keris", "saxophone", "flower", "owl", "popcorn", "dice", "compass", "moon", "cherry", "magic-wand", "envelope", "penguin", "trophy", "tea-cup", "helicopter"];
// group -> what sticks out of its folder.
export const folders = {
  "Indonesia": [
    "monas",
    "bajaj",
    "angklung",
    "gong",
    "satay"
  ],
  "Food": [
    "burger",
    "ice-cream",
    "steak",
    "donut",
    "croissant"
  ],
  "Weather & nature": [
    "cactus",
    "rainbow",
    "lightning",
    "flower",
    "moon"
  ],
  "Music": [
    "accordion",
    "trumpet",
    "violin",
    "harp",
    "saxophone"
  ],
  "Vehicles": [
    "train",
    "scooter",
    "helicopter",
    "sailboat",
    "hot-air-balloon"
  ],
  "Devices": [
    "game-console",
    "drone",
    "earbuds",
    "smartwatch",
    "projector"
  ]
};
export const styled = ["coffee-cup", "butterfly", "becak", "bell", "camera", "kerincing"];
