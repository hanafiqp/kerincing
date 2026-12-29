// Command ink measures the share of each icon's painted pixels that are navy ink.
package main

import (
	"fmt"
	"image/png"
	"os"
	"sort"
	"strings"
)

func main() {
	f, err := os.Open(os.Args[1])
	if err != nil {
		panic(err)
	}
	img, err := png.Decode(f)
	if err != nil {
		panic(err)
	}
	raw, _ := os.ReadFile(os.Args[2])
	names := strings.Fields(string(raw))
	scale := img.Bounds().Dx() / 640 // device pixels per CSS px (cells are 64px, 10 per row)
	if scale < 1 {
		scale = 1
	}
	type row struct {
		name string
		ink  float64
	}
	var rows []row
	cell := 64 * scale
	for i, n := range names {
		x0, y0 := (i%10)*cell, (i/10)*cell
		var painted, ink int
		for y := y0; y < y0+cell; y++ {
			for x := x0; x < x0+cell; x++ {
				r, g, b, _ := img.At(x, y).RGBA()
				r, g, b = r>>8, g>>8, b>>8
				if r > 245 && g > 245 && b > 245 {
					continue // white page
				}
				painted++
				// navy ink #1b2340 and its anti-aliased blends: dark and blue-leaning
				if r < 90 && g < 95 && b < 130 {
					ink++
				}
			}
		}
		if painted > 0 {
			rows = append(rows, row{n, float64(ink) / float64(painted)})
		}
	}
	sort.Slice(rows, func(a, b int) bool { return rows[a].ink > rows[b].ink })
	sum := 0.0
	for _, r := range rows {
		sum += r.ink
	}
	fmt.Printf("icons %d, mean ink %.0f%%\n", len(rows), 100*sum/float64(len(rows)))
	for i, r := range rows {
		if i < 25 || i >= len(rows)-8 || os.Getenv("ALL") != "" {
			fmt.Printf("%3.0f%% %s\n", 100*r.ink, r.name)
		}
	}
}
