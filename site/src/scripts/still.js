// A simple icon, or another one with the option bold, as one small SVG file that needs no style sheet: what a designer or another program can use.
// It takes the color of the text around it, or the color it is given. Null: this icon or style has no such picture.
import { penned, weight } from "../../../studio/variants.js";
const tidy = (m) => m.replace(/ (?:class|data-part)="[^"]*"/g, "");
const paint = (markup, how) => tidy(markup.replace(/<(path|circle)((?: class="([^"]*)")?)([^>]*?)\/>/g, (_, tag, __, cls = "", rest) => { const set = how(cls.split(" ")); return set === null ? "" : `<${tag}${rest}${set}/>`; }));
// An icon that is simple already, in bold. The drawing is a mask: white is ink, black is nothing, and a shape covers what is behind it.
function boldOf(icon, style, color) {
  const w = +weight(style, 48, true), solid = style === "solid", dot = (w * (style === "line" ? 0.72 : 0.8)).toFixed(2);
  const drawn = (solid ? icon.glyph : penned(icon.line, icon.pen)).replace(/<\w+\b[^>]*(?:display="none"|\sopacity="0")[^>]*\/>/g, "").replace(/<(path|circle|rect|ellipse|polygon|polyline|line)\b([^>]*?)\/>/g, (_, tag, rest) => {
    const c = (/class="([^"]*)"/.exec(rest)?.[1] ?? "").split(" "), has = (...k) => k.some((n) => c.includes(n));
    if (solid) return `<${tag}${rest} fill="${has("ko", "gap", "lit") ? "#000" : "#fff"}"${has("gap") ? ' stroke="#000" stroke-width="2.5"' : ' stroke="none"'}/>`;
    if (has("dot", "lit")) return `<${tag}${has("dot") ? `${rest.replace(/ r="[^"]*"/, "")} r="${dot}"` : rest} fill="#fff" stroke="none"/>`;
    return `<${tag}${rest.replace(/ stroke-dasharray="[^"]* 999"/, "")}${has("s") ? ` fill="${style === "duotone" && !has("lt") ? "#fff" : "#000"}"` : ""}/>`;
  });
  // In duotone the inside is a light tint: the mask lets 22% through there, and all of it on the lines.
  const tint = style === "duotone" ? drawn.replaceAll('fill="#fff"/>', 'fill="#383838"/>') : drawn;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48"><mask id="${icon.name}-${style}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48" style="mask-type:luminance" color-interpolation="sRGB"><g fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${tidy(tint)}</g></mask><path fill="${color}" mask="url(#${icon.name}-${style})" d="M0 0H48V48H0Z"/></svg>\n`;
}
export function stillOf(icon, style, color = "currentColor", bold = false) {
  if (bold && !icon.simple && ["line", "outline", "duotone", "solid"].includes(style)) return boldOf(icon, style, color);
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
  return holes ? file(`<mask id="${icon.name}-${style}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">${drawn}</mask><path fill="${color}" stroke="none" mask="url(#${icon.name}-${style})" d="M0 0H48V48H0Z"/>`, ink) : file(drawn, color);
}
