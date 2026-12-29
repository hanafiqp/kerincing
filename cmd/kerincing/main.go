// Command kerincing lists the icons and serves the studio for drawing and reviewing them.
//
//	kerincing index            rewrite studio/icons/index.js from the icon files
//	kerincing serve [-addr]    serve the local studio
package main

import (
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
)

func main() {
	if len(os.Args) < 2 {
		usage()
	}
	switch os.Args[1] {
	case "index":
		n, err := writeStudioIndex()
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		fmt.Printf("studio/icons/index.js: %d icons\n", n)
	case "serve":
		fs := flag.NewFlagSet("serve", flag.ExitOnError)
		addr := fs.String("addr", "127.0.0.1:5177", "listen address")
		_ = fs.Parse(os.Args[2:])
		http.Handle("/", http.FileServer(http.Dir(".")))
		http.HandleFunc("/studio/icons/bundle.js", serveStudioBundle)
		log.Printf("studio: http://%s/studio/", *addr)
		log.Fatal(http.ListenAndServe(*addr, nil))
	default:
		usage()
	}
}

func usage() {
	fmt.Fprintln(os.Stderr, "usage: kerincing index | serve [-addr host:port]")
	os.Exit(2)
}
