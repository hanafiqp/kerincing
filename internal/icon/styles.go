package icon

import (
	"encoding/xml"
	"fmt"
	"strings"
)

// Styles, in display order. Every style is made from the same source
// layers; only paint changes, never the shapes.
var Styles = []string{"outline", "solid", "duotone", "tonal", "glass", "dots", "sticker", "alive"}

const stroke = `stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`

// Render returns a standalone SVG for one style. Colors use
// currentColor, so the icon takes the CSS color of where it is placed.
// IDs (masks, gradients) are prefixed "k-<name>-<style>" so several
// icons can live on one page.
func Render(ic *Icon, style string) (string, error) {
	base, detail, frame := layer(ic, "base"), layer(ic, "detail"), layer(ic, "frame")
	id := fmt.Sprintf("k-%s-%s", ic.Name, style)
	var b strings.Builder
	w := func(format string, a ...any) { fmt.Fprintf(&b, format, a...) }

	solid := func(prefix string) {
		w(`<defs><mask id="%s-m" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">`, prefix)
		w(`<rect width="24" height="24" fill="#fff"/><g fill="none" stroke="#000" %s>%s</g></mask></defs>`, stroke, detail)
		w(`<g mask="url(#%s-m)"><g fill="currentColor" stroke="currentColor" %s>%s</g></g>`, prefix, stroke, base)
		w(`<g fill="none" stroke="currentColor" %s>%s</g>`, stroke, frame)
	}

	switch style {
	case "outline":
		w(`<g fill="none" stroke="currentColor" %s>%s%s%s</g>`, stroke, base, detail, frame)
	case "solid":
		solid(id)
	case "duotone":
		w(`<g fill="currentColor" fill-opacity=".3">%s</g>`, base)
		w(`<g fill="none" stroke="currentColor" %s>%s%s%s</g>`, stroke, base, detail, frame)
	case "tonal":
		// With nothing drawn on top, a light tint alone reads as "disabled".
		tint := ".22"
		if detail == "" && frame == "" {
			tint = ".55"
		}
		w(`<g fill="currentColor" fill-opacity="%s" stroke="currentColor" stroke-opacity="%s" %s>%s</g>`, tint, tint, stroke, base)
		w(`<g fill="none" stroke="currentColor" %s>%s%s</g>`, stroke, detail, frame)
	case "glass":
		_, minY, _, maxY := BaseBox(ic)
		hlTop, hlH := minY-1.5, (maxY-minY)*0.42+1.5
		w(`<defs><linearGradient id="%s-g" x1="0" y1="0" x2="0" y2="1">`, id)
		w(`<stop offset="0" stop-color="currentColor" stop-opacity=".95"/><stop offset="1" stop-color="currentColor" stop-opacity=".5"/></linearGradient>`)
		w(`<clipPath id="%s-c">%s</clipPath></defs>`, id, base)
		w(`<g fill="url(#%s-g)" stroke="url(#%s-g)" %s>%s</g>`, id, id, stroke, base)
		w(`<g clip-path="url(#%s-c)"><rect x="0" y="%.2f" width="24" height="%.2f" fill="#fff" fill-opacity=".3"/></g>`, id, hlTop, hlH)
		w(`<g fill="none" stroke="#fff" stroke-opacity=".9" %s>%s</g>`, stroke, detail)
		w(`<g fill="none" stroke="currentColor" stroke-opacity=".8" %s>%s</g>`, stroke, frame)
	case "dots":
		// Dotted edge only: dotted details get lost at small sizes.
		w(`<g fill="currentColor" fill-opacity=".14">%s</g>`, base)
		w(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 3">%s</g>`, base)
		w(`<g fill="none" stroke="currentColor" %s>%s%s</g>`, stroke, detail, frame)
	case "sticker":
		// Shrink a little so the white edge stays inside the 24px box.
		w(`<g transform="translate(12 12) scale(.86) translate(-12 -12)" style="filter:drop-shadow(0 .5px .6px rgba(0,0,0,.3))">`)
		w(`<g fill="#fff" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">%s%s</g>`, base, frame)
		solid(id)
		w(`</g>`)
	case "alive":
		w(`<g fill="currentColor" stroke="currentColor" %s>%s</g>`, stroke, base)
		if ic.Face == nil || !ic.Face.HideDetail {
			w(`<g fill="none" stroke="#fff" stroke-opacity=".85" %s>%s</g>`, stroke, detail)
		}
		w(`<g fill="none" stroke="currentColor" %s>%s</g>`, stroke, frame)
		if f := ic.Face; f != nil {
			// Eyes are sized to read at 32px and up.
			s := f.Scale * 1.6
			dx := 1.25 * s
			for _, x := range []float64{f.X - dx, f.X + dx} {
				w(`<ellipse cx="%.2f" cy="%.2f" rx="%.2f" ry="%.2f" fill="#fff"/>`, x, f.Y, 0.95*s, 1.15*s)
				w(`<circle cx="%.2f" cy="%.2f" r="%.2f" fill="#1f2937"/>`, x+0.15*s, f.Y+0.15*s, 0.55*s)
				w(`<circle cx="%.2f" cy="%.2f" r="%.2f" fill="#fff"/>`, x+0.35*s, f.Y-0.1*s, 0.18*s)
			}
		}
	default:
		return "", fmt.Errorf("unknown style %q", style)
	}
	return fmt.Sprintf(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><g class="k-motion">%s</g></svg>`, b.String()), nil
}

// layer serializes the shapes of one layer back to SVG markup.
func layer(ic *Icon, name string) string {
	var b strings.Builder
	for _, s := range ic.Layers[name] {
		b.WriteString("<" + s.XMLName.Local)
		for _, a := range s.Attrs {
			b.WriteString(" " + a.Name.Local + `="`)
			xml.EscapeText(&b, []byte(a.Value))
			b.WriteString(`"`)
		}
		b.WriteString("/>")
	}
	return b.String()
}
