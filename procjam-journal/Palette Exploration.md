[[2026-12-09]]

shadow / midtone / highlight exploration.

Reference links:
* [MDN SVG API](https://developer.mozilla.org/en-US/docs/Web/API/SVG_API) (we'll be getting SVG objects back from selector queries and updating their fill and maybe stroke attributes).
* [MDN HTML DOM API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API)  (we'll be querying into the html+svg DOM using the query selectors defined on HTMLDocument) which means that [MDN Document API](https://developer.mozilla.org/en-US/docs/Web/API/Document) is probably the better starting place.
* And I guess we need HTML5 Canvas, sigh, since some things are fighting related to HTML + JS + SVG? Or maybe we generate svg actively. So let's do that I guess. It almost feels like I should grab a templating engine.

- [ ] Objective: a sample object array with a set of saturated midtones with highlights and shadows mixed toward bright/hot or bright/cool (sunny day tones, cloudy day or indoor tones).
	- [x] Create a svg+js page.
		- [ ] [tints.htm](./jampages/tints.htm).
	- [x] Create a sample image, maybe a sphere with spot highlight and crescent shadow.
	- [ ] Create a list of saturated rgb midtones, say six or eight tints. "HSV primaries as RGB", ROYGBIV, maybe even an UNSATURATED midtone so we see the mixing of the illumination and counter-illumination?
	- [ ] For each saturated midtone, generate via mixing with reddish or bluish light (sunny, cloudy), or reddish or bluish dark (cloudy, sunny).
	- [ ] Render the samples.
- [ ] Extensions
	- [ ] controls for the rgb of the highlight or shadow
	- [ ] hue selector for the midtone
	- [ ] controls :sun: or :cloud: to choose sunlight or shade colorway or maybe even :moon: for way-dark, way-blue transformation.

I now have a sample page but I don't seem to be able to write into the SVG element properties usefully (the DOM only sees the "use" elements and nothing inside, nor does it re-render a "fill"). Wait a second. I think I need to use "inherit" in the SVG. Nope, after document load, I can modify SVG properties, but can't see inside "use" and there's no re-render. Using an unbound "inherit" defaults to black and stays that way.

Two paths:
* Dynamically add svg elements to the runtime DOM using a JS to set them programmatically, don't try modifying rendered svg components in the original DOM. **Preferred** since I can use HTML widgets. So I need to create the images some other way and **argh**. What, canvas? I guess I understand PaperJS all the better.
* Switch to a SVG document to make the elements visible and writable?
