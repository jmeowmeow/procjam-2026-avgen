[[2026-12-09]] [[2026-12-10]].

shadow / midtone / highlight exploration.

Find the work at [jamwork/tints.htm](jamwork/tints.htm)

Reference links:
* [MDN SVG API](https://developer.mozilla.org/en-US/docs/Web/API/SVG_API) (we'll be getting SVG objects back from selector queries and updating their fill and maybe stroke attributes).
* [MDN HTML DOM API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API)  (we'll be querying into the html+svg DOM using the query selectors defined on HTMLDocument) which means that [MDN Document API](https://developer.mozilla.org/en-US/docs/Web/API/Document) is probably the better starting place.
* And I guess we need HTML5 Canvas, sigh, since some things are fighting related to HTML + JS + SVG? Or maybe we generate svg actively. So let's do that I guess. It almost feels like I should grab a templating engine.

![[tints-midtone-hilite-shade.png]]

- [ ] Objective: a sample object array with a set of saturated midtones with highlights and shadows mixed toward bright/hot or bright/cool (sunny day tones, cloudy day or indoor tones).
	- [x] Create a html+svg+js page.
		- [x] [tints.htm](./jampages/tints.htm) reworked (messier SVG, but affordances for JS changes to the DOM).
		- [x] consider a non-svg second version **NOPE**
	- [x] Create a sample image, maybe a sphere with spot highlight and crescent shadow.
	- [x] Create a list of saturated rgb midtones, say six or eight tints. "HSV primaries as RGB", ROYGBIV, maybe even an UNSATURATED midtone so we see the mixing of the illumination and counter-illumination?
	- [x] For each saturated midtone, **generate via mixing** with reddish or bluish light (sunny, cloudy), or reddish or bluish dark (cloudy, sunny).
	- [x] Render the generated samples.
- [ ] Extensions
	- [ ] hover or click to inspect the sample tint values
	- [ ] controls for the rgb of the highlight or shadow
	- [ ] hue selector for the midtone
	- [ ] controls :sun: or :cloud: to choose sunlight or shade colorway or maybe even :moon: for way-dark, way-blue transformation.

Reworked to expose SVG element properties on the explicit "use" elements as attributes, since the inherited values cannot be navigated in the runtime DOM.

Next step: add programmatic rewriting of the exposed color attributes so that we can compute them. **DONE**.

[[2026-12-10]] pairing with Ofer on HSL work.

Fixed an elementary expression error in the "shade" computation; tweaked color logic and sample disc proportions to look nicer, including making the "shade" much brighter. Used a 3-4-5 triangle for offsetting the midtone and highlight overlay discs. Included samples using both RGB and HSL primary tint definitions.

Added a little delay before the paint and a reload, to make the paint action visible.
