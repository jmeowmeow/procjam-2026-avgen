See [[Summer Girl]], [[Summer Girl Variations]].

An update in [[Summer Girl Tracery Both Sides]]

Using the online Tracery grammar editor and previewer at https://tracery.io/editor/ , I created a description for the rear-facing dolls and hand-rendered one from one of the book models in [[Summer Girl Variations]], substituting the cropped diamond shaped bag, and using a paint program for the coloring.

![[summer-girl-tracery-preview.png]]

Here is the Tracery grammar for the rear-facing doll.

```tracery
{
"bright": ["yellow", "white", "light blue", "light green", "pink"],
"dark": ["brown", "dark gray", "red", "blue", "green", "purple"],
"color": ["#bright#", "#dark#"],
"leftright": ["left", "right"],
"dollbox": ["a perspective-rendered box with pale purple floor, #bright# sides, and #dark# back"],
"fabric": ["#dark# and #bright# plaid", "#bright# and #dark# striped", "#dark# linen", "#bright# cotton" ],
"nonfabric": ["#color# vinyl", "#dark# neoprene", "#bright# oilcloth"],
"material": ["#fabric#", "#nonfabric#"],
"shape": ["large round", "square", "rectangular", "hexagonal", "small round", "cropped diamond shaped"],
"skin": ["pale", "pink", "tan", "brown", "sunburned", "golden"],
"frontfacing": [ "standing in a sundress carrying a bag" ],
"rearfacing": ["standing upright with feet together, wearing low-heeled #dark# shoes, arms down in front, bare #skin# shoulders, a #fabric# knee-length sundress, with a #shape# #material# bag over her #leftright# shoulder resting on the same hip" ],
"doll": ["a front-facing doll, #frontfacing#", "a doll turned away, #rearfacing#"],
"origin": ["A picture of #doll#, framed by #dollbox#."]
}
```

Here is a URL-encoded version pointing to Gregory Avery Weir's GitHub Pages editor:
	[gregoryaveryweir.github.io/tracery-live/?json=...](https://gregoryaveryweir.github.io/tracery-live/?json=XQAAAAI5BAAAAAAAAAA9iIhHY8eHIM88WF2PXSpcq6BQObMKgQhOZW2ppvXrxEEBmW6GXeNrf7tRcNqm%2F1yrELZ%2BJDQI%2BAJYrJWZ9Bi7qThGLhx%2FJo29Chy%2BzxmvVr3qeut%2Bz9vOxQUeL4tCT%2ByHKiNJtTv7lnlggtENpEovTxYSr8JfI7pPXlff2aQLM5OR1uduRrK4s1U7PEsnZsjnx7TLD2rQ6UIPx7NR9l%2FuLuRd%2B4ggkHhXpWKx7UzdeDmdH%2F8F4%2F%2FrUoxt9U0xnIuugS4sLxj855CjmX7iQ2KshK8BW9uYnj04MEdzNISlgcQfJbGkhzcJNKamQ47tnbQrlf8yUvnorZ%2FhFW1uOHMwCWMC6Cyjnt3Nf7Z28%2BNuNLelYAA0lVQHqpUQZEK%2BqvR%2FxAh10fRyqQK65VzSkyILq9pvkvtd%2FC1CIlu0zuAQKPGiK7EiKz35lule%2Bs%2BDrWk8rS2eyX8%2Ffy4oGpLaMzoIi7sB7Sb%2BcGOnoO%2F57DfRFSFU%2BKjf8mZxJOxwNXNiSm%2FfhMk9rZZt7kWRXaru%2BvzppF11H%2BqQfZLeKa1qOqVigrh4QHf5or46zte3rA90kIOmc9f%2BGyZzJ%2F9vCq78Ubg%2B%2Bh8R6qYYm%2F3mUibfUSdNeSxES2t8O%2FGOGL2z9sUbTK%2FCHpXlOvagLh8Senboq9cr0R6GiW65qXOh2PAq05w9wsSimWptK4IBrJ51INYmpjNj7C7r%2F4BVSCt9Yzvd0RXYoq%2By8YNDu810oQnQMCaMUWgykU8MPVlVwNW7hik2c%2F%2F0dsfd)

Here are some sample runs in the Tracery editor:

A picture of a front-facing doll, standing in a sundress carrying a bag, framed by a perspective-rendered box with pale purple floor, white sides, and red back.

A picture of a doll turned away, standing upright with feet together, wearing low-heeled brown shoes, arms down in front, bare brown shoulders, a brown and white plaid knee-length sundress, with a hexagonal light green oilcloth bag over her right shoulder resting on the same hip, framed by a perspective-rendered box with pale purple floor, yellow sides, and dark gray back.

A picture of a doll turned away, standing upright with feet together, wearing low-heeled blue shoes, arms down in front, bare brown shoulders, a light blue and red striped knee-length sundress, with a large round blue vinyl bag over her right shoulder resting on the same hip, framed by a perspective-rendered box with pale purple floor, pink sides, and red back.

A picture of a doll turned away, standing upright with feet together, wearing low-heeled red shoes, arms down in front, bare pink shoulders, a pink cotton knee-length sundress, with a hexagonal pink vinyl bag over her left shoulder resting on the same hip, framed by a perspective-rendered box with pale purple floor, pink sides, and dark gray back.

A picture of a doll turned away, standing upright with feet together, wearing low-heeled brown shoes, arms down in front, bare brown shoulders, a blue and light green plaid knee-length sundress, with a rectangular blue vinyl bag over her left shoulder resting on the same hip, framed by a perspective-rendered box with pale purple floor, light blue sides, and blue back.