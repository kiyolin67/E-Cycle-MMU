# E-Cycle MMU

A website for MMU students to learn about recycling and e-waste, and to sell, exchange or give away unwanted items.

**Live site:** https://YOUR-USERNAME.github.io/e-cycle-mmu/ (replace with the real link)
**Deadline:** 25 December 2026. Code freeze: 22 December.

## New here? Where do I write my code?

1. Open **your** page (see the table below) in VS Code.
2. Find **`▼▼▼ YOUR WORK STARTS HERE ▼▼▼`** and write your name next to "Page owner".
3. Build your page between **START** and **`▲▲▲ YOUR WORK ENDS HERE ▲▲▲`**. Leave everything marked **DO NOT EDIT** alone.
4. Styles go in `css/style.css`, in **your page's section** at the bottom. Start every rule with your page's class, e.g. `.page-flea-market h2 { ... }`.
5. Pictures go in `images/`, scripts in `js/`.

Not sure? Ask the testing & integration developer before editing a shared part.

## Who owns what

| Page / area | File | Owner |
|---|---|---|
| Home, navigation, layout | `index.html`, `css/style.css` | Frontend developer 1 |
| Student Flea Market | `flea-market.html` | Frontend developer 2 |
| Listing storage | `js/` | Database/backend developer |
| Recycling Guide, E-Waste, Resources | `recycling-guide.html`, `e-waste.html`, `resources.html` | (fill in) |
| About / Contact | `about.html` | (fill in) |
| Testing, merging, deployment | whole repo | Testing & integration developer |

## Folder rules

```
index.html, flea-market.html, ...   all pages sit in the top folder
css/style.css                       shared styles (colours and fonts are variables at the top)
js/                                 scripts
images/                             pictures (use lowercase-with-hyphens.jpg names)
```

- All pages are in one folder, so the **shared nav is identical on every page**. Copy it exactly from `index.html`. If the nav changes, it changes on every page in the same pull request.
- Use relative links: `href="flea-market.html"`, `src="images/old-phone.jpg"`. A link starting with `/` breaks on GitHub Pages.
- File names are lowercase-with-hyphens. GitHub Pages is case-sensitive: `Image.JPG` and `image.jpg` are different files.
- Don't change `css/style.css` variables without telling the team.

## How to work

1. **Get the repo** (once): in GitHub Desktop, File → Clone repository → `e-cycle-mmu`.
2. **Make your own branch**: Current branch → New branch → `feature/your-page` (for example `feature/flea-market`).
3. **Preview**: open the folder in VS Code, right-click `index.html` → *Open with Live Server*.
4. **Save your work**: commit with a short message ("Add listing cards") → Push origin.
5. **Ask to merge**: Create Pull Request, fill in the checklist, and send the link to the testing & integration developer.
6. **Fix anything they find** on the same branch and push again. The pull request updates by itself.
7. **Before starting new work**: switch to `main` → Fetch/Pull → then make a new branch from it.

Never push straight to `main`. It is protected, and the live site builds from it.

## Reporting bugs

Use **Issues → New issue → Bug report**. Add the label for the page it affects.
