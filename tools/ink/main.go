// Command ink measures the share of each icon's painted pixels that are navy
// outline ink, from screenshots of studio/ink.html.
//
// usage: ink names.txt shot1.png [shot2.png ...]
// Each shot is the same grid (10 cells of 64 CSS px per row) at a different
// icon size. An icon's ink is the mean over all shots, so one lucky pixel
// alignment cannot pass or fail an icon.
package main

import (
	"fmt"
	"image"
	"image/png"
	"os"
	"sort"
	"strings"
)

type row struct {
	name string
	ink  float64
}

func main() {
	raw, err := os.ReadFile(os.Args[1])
	if err != nil {
		panic(err)
	}
	names := strings.Fields(string(raw))
	total := map[string]float64{}
	count := map[string]int{}
	for _, path := range os.Args[2:] {
		f, err := os.Open(path)
		if err != nil {
			panic(err)
		}
		img, err := png.Decode(f)
		f.Close()
		if err != nil {
			panic(err)
		}
		for n, v := range measure(img, names) {
			total[n] += v
			count[n]++
		}
	}
	var rows []row
	for _, n := range names {
		if count[n] > 0 {
			rows = append(rows, row{n, total[n] / float64(count[n])})
		}
	}
	report(rows)
}

func measure(img image.Image, names []string) map[string]float64 {
	out := map[string]float64{}
	scale := img.Bounds().Dx() / 640 // device pixels per CSS px
	if scale < 1 {
		scale = 1
	}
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
			out[n] = float64(ink) / float64(painted)
		}
	}
	return out
}

func report(rows []row) {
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
