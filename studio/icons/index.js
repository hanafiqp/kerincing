// All studio icons. Hero icons have hand-written play(); verb icons are data.
import ticket from "./ticket.js";
import bell from "./bell.js";
import suitcase from "./suitcase.js";
import box from "./box.js";
import laptop from "./laptop.js";
import chest from "./chest.js";
import wallet from "./wallet.js";
import elevator from "./elevator.js";
import stapler from "./stapler.js";
import envelope from "./envelope.js";
import receipt from "./receipt.js";
import handbell from "./handbell.js";
import phone from "./phone.js";

export const hero = [ticket, bell, suitcase];
export const verbIcons = [box, laptop, chest, wallet, elevator, stapler, envelope, receipt, handbell, phone];
export const all = [...hero, ...verbIcons];
