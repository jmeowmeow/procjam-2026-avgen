
### Launch Page

Quartz is nice, but we may need a [Jam Pages Index Page](jamwork/index.htm) outside the SSG framing.

This link is intended to jump out of the SSG framing and especially the SSG navigation javascript so the web toys will run on the first load and not need a page reload to shake off the Quartz client scripts supporting navigation, the explorer, search, etc.

Unfortunately it doesn't do what I hoped it would do, so maybe I need a `<svg>` page to index the html+js and svg+js pages!

## Prior Art
I dropped a few one-page web toys in. The svg+js one works out of the box, the html+js ones are fighting with the Quartz static site generation publishing and link-following logic, and may need a Ctrl-R/Cmd-R reload.
* svg+js [Hunt the Wumpus](jamwork/wumpus.svg)
* html table+js [Planning Poker](./jamwork/planningpoker.htm)
* html canvas+js [Interactive Julia Set](./jamwork/juliaset.htm)

[[Prior Art Previews]]

## Tech Stack

### Deployed As

* Probably single-page HTML+JS? maybe SVG+JS, or SVG as a scene tree to operate on? For that we'd want a SVG-in-JS representation, either a parser/renderer or maybe just a scene tree and output-to-svg.
* Assets acquired as bitmaps or SVGs and included into each page as relevant.
* Think about palettes and palette transformations related to your assets.

### Libraries
* Tracery? geometry libraries? even PaperJS

### Assets
* The wise advise: secure your assets before you get lost in your algorithms.
* See [[Resources]].
* See OpenMoji, OpenMoji is fun and has vector representations you might be able to work with.

And then there are my sprites from PixieReport.

![[pixiereport-set-2-sprites.png]]


### Tools
* raster: paint (KolourPaint, MS Paint); The Gimp for filtering, geometric and color transformations
* vector: Inkscape, maybe you want to start by importing an SVG template.

Here are my starting ideas, aimed at getting assets onboard.

## Jam Pages

ProcJam 2026: Leap of Faith!

* [ ] Paperdoll overlay. Use HTML5 canvas to composite a set of clothes, features, accessories in the style of an avatar maker. Aim for a **set of assets in hand**, maybe embedded as data: resources, sprited images addressable as bits, or even loadable images (cf. the Exocolonist Memory Card Maker).
	* [ ] Refine: improve the UI/UX for widgets/controls.
	* [ ] Refine: encode the current state as a param string, allow copying and/or pasting.
	* [ ] Procgen: interpret any bit stream as avatar generation signal, whether as PRNG seed or as transformations on a current state.
	* [ ] Refine: add procgen / random stylings, for example, any asset might get a color or glitch filter. Palette morphing might count as this.
	* [ ] Enrich: design random blessings or curses a la Runequest's geases and gifts, or Chaotic Features for Chaotic Creatures.
	* [ ] Enrich: build out a character profile card like a collectable card game.
* [ ] Cartoon generator, a nod to redblobgames, Scott McCloud's expressions, and my incomplete parametric cartoon generator **svgcats**. see pic in [[Examples]].
* [ ] Random Attribute roller, each one rolling at a different speed, stop when ready.
	* [ ] an homage to an old PC hack-n-slash game chargen
* [ ] Chargen for something you like, combine with an avgen? like Diaspora, or like a simpler FATE game. Or maybe just a bunch-o-mooks generator.
* [ ] Scene tree overlay. A stack of cards, each one being a SVG entity? create them, add little shadows, have them overlay each other, manipulate them.
	* [ ] kinetic throw, bouncing off the edge and landing?
* [ ] tinyspires homage: an SVG rendered from a procgen ruleset with Tracery or similar. Experiment with walking the SVG and manipulating the styling.