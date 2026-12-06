The Procjam 2026 repo uses Quartz Publish derived from [quartz.jzhao.xyz/github-action](https://quartz.jzhao.xyz/github-action) to generate a static GitHub Pages site from the Obsidian vault used during local development. 

The jam output (interactive pages) is also intended to be part of the GitHub pages site, if practical.

GitHub Pages Site: [procjam-2026-avgen](https://jmeowmeow.github.io/procjam-2026-avgen/)

embedded config in .github/workflows/deploy.yml:
``` yaml
 uses: quartz-community/action@v1
        with:
          directory: ./procjam-journal
          configuration: |
            configuration:
              enableSPA: false
```

[[2026-12-03]] -- initial vault docs publish and slight tuning, adding index.md to the vault.

[[2026-12-04]] -- publishing interactive pages from the vault, tuning needed for html (but not svg+js). Hunt the Wumpus in svg+js here: [jamwork/wumpus.svg](jamwork/wumpus.svg). It looks like the problem is SlugifyPath in the community utils package, fie on you, let's try ".htm". This **sort-of** works, but the link dispatch within the Quartz static site is messy, and renders the page as if it were getting included in the site, with fonts, navigation scripts, etc. Performing a **reload** on the page in the browser gets the document context correct. Very strange. Anyway, for now it'll sort-of work. Maybe I should lean on the Quartz community for this.

[[2026-12-05]] -- A slightly sharpened question about link dispatch and the "back" button got a pointer from Google Gemini to the single-page-application navigation niceties being a problem. Fixed by adding the "configuration" section with `enableSPA: false`. So we're good to go, as long as we use **.htm** for the extension on HTML+JS pages, not **.html** .