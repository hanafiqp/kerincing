// A simple icon as one small SVG file that needs no style sheet: what a designer or another program can use.
// It takes the color of the text around it, or the color it is given. Null: this icon or style has no such picture.
import { weight } from "../../../studio/variants.js";
const tidy = (m) => m.replace(/ (?:class|data-part)="[^"]*"/g, "");
const paint = (markup, how) => tidy(markup.replace(/<(path|circle)((?: class="([^"]*)")?)([^>]*?)\/>/g, (_, tag, __, cls = "", rest) => { const set = how(cls.split(" ")); return set === null ? "" : `<${tag}${rest}${set}/>`; }));
export function stillOf(icon, style, color = "currentColor") {
  if (!icon.simple || !["line", "outline", "duotone", "solid"].includes(style)) return null;
  const file = (inner, stroke) => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" fill="none" stroke="${stroke}" stroke-width="${+weight(style, 48, true)}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>\n`;
  if (style !== "solid") return file(paint(icon.line, (c) => {
    const tint = style === "duotone" && c.includes("s") && !c.includes("lt") ? ` fill="${color}" fill-opacity=".22"` : "";
    if (c.includes("n")) return tint ? `${tint} stroke="none"` : null;
    return c.includes("pt") ? ` fill="${color}" stroke="none"` : tint;
  }), color);
  const holes = /class="(?:ko|gap)/.test(icon.glyph), ink = holes ? "#fff" : color;
  const drawn = paint(icon.glyph, (c) => {
    const p = c.includes("ko") || c.includes("gap") ? "#000" : ink;
    return `${c.includes("i") ? "" : ` fill="${p}"`}${c.includes("n") || c.includes("pt") ? ' stroke="none"' : p === ink ? "" : ` stroke="${p}"`}${c.includes("gap") ? ' stroke-width="8.74"' : c.includes("o") ? ' stroke-width="4.79"' : ""}`;
  });
  // Holes are really open: the drawing is a mask, white where the color comes through.
  return holes ? file(`<mask id="${icon.name}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">${drawn}</mask><path fill="${color}" stroke="none" mask="url(#${icon.name})" d="M0 0H48V48H0Z"/>`, ink) : file(drawn, color);
}
