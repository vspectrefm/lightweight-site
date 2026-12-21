# I Lost My Soul to a Lightweight — companion site

A static, self-contained site for the OoC story: plain HTML, CSS and JS. There's no framework, no backend and no external assets. Node (18+) is only used for the helper scripts. The site itself runs from any static host.

```
index.html            the page
css/site.css          all styling (art ratios are CSS vars at the top)
js/config.js          ← the play link goes here
js/art-manifest.js    every art path, alt text, name, bio, line
js/main.js            behaviour (cast rendering, shimmy, play link, reveals)
public/art/…          drop-in art folders (empty until you add files)
public/ornaments/…    SVG ornaments made for the site
docs/IMAGE_MANIFEST.md   art specs and descriptions of each ornament
tools/                preview server, asset check, build
```

## Preview

```bash
node tools/serve.mjs                        # http://localhost:8080/
node tools/serve.mjs --base /lightweight/   # mimics a GitHub Pages project site
```

(`npm run preview` / `npm run preview:repo` do the same thing.) Python works too: `python3 -m http.server`. Placeholders show wherever art is missing, so you can preview before any art arrives.

## Set the play link

Open `js/config.js` and fill in `playUrl` with an `https://` link. If it's left empty, both Play buttons show a "Tab opens soon" note instead of a link.

## Drop in the art

Use the exact names and casing below. The paths are already in `js/art-manifest.js`, so nothing else needs wiring.

| What | Put it here |
|---|---|
| First-appearance cards (from the first-appearance ZIP) | `public/art/entrances/{KEY}_FIRST_APPEARANCE.webp` |
| Abby's card: use the **standalone drool-free** `ABBY_FIRST_APPEARANCE.webp`, not the one in the ZIP. It's also used for the hero. | `public/art/entrances/ABBY_FIRST_APPEARANCE.webp` |
| Talking stills (from `LW_Complete_Modules/{KEY}/{KEY}_TALKING.webp` only; don't use the older 34-image ZIP) | `public/art/talking/{KEY}_TALKING.webp` |
| Abby's shimmy, the **SLOW** loop (not the faster loop or the purple-background prototype) | `public/art/abby/ABBY_DANCE_SLOW.webp` |
| Optional GIF fallback | `public/art/abby/ABBY_DANCE_SLOW.gif` |

Keys: `ABBY LUCY BEA DELILAH JEZEBEL CAIN BATHSHEBA LAZARUS LEGION MAMI LIVVY NIA`

The site uses only these files (12 first appearances, 12 talking stills, plus the shimmy loop). The drained/hurt shot isn't used, and no other emotions are loaded. Each talking still only loads when someone opens "Catch X's eye". Abby's still is the default state of her shimmy slot.

If neither shimmy file is present, the button stays hidden and the still stays in place.

## Check the art

```bash
node tools/check-assets.mjs            # preview: lists missing files; fails only on mis-cased or broken files
node tools/check-assets.mjs --release  # release: also fails if any required file is missing
```

The check reads the manifest, flags mis-cased names (for example `nia_first_appearance.webp`, which works on some machines and breaks on GitHub Pages), checks WebP/GIF headers, warns if the shimmy loop isn't animated or isn't 16:9, and lists stray files in the art folders.

## Build and deploy (GitHub Pages project site)

All paths are relative, so the site works at `/` and at `/<repo>/` without changes.

**Simplest:** push the repo, then go to Settings → Pages → Deploy from a branch → `main` / root. (`.nojekyll` is included.)

**With a release gate:** `.github/workflows/pages.yml` runs `node tools/build.mjs --release` and deploys `dist/`. To use it, set Settings → Pages → Source to GitHub Actions. A deploy fails if any art is missing or mis-cased.

```bash
node tools/build.mjs            # copy publishable files to dist/
node tools/build.mjs --release  # same, but run the release art check first
node tools/serve.mjs --dir dist --base /lightweight/
```

## Notes

- First-appearance and talking art are assumed to be 16:9 (`--entrance-ratio` and `--talk-ratio` in `css/site.css`). Images use `object-fit: contain`, so baked-in lettering is never cropped.
- The alt text in the manifest only covers what the brief says about each design. Once the real cards are in, tighten it to match them.
- Decorative motion (receipt printing, stamp, sign flicker, reveals) switches off for visitors who prefer reduced motion. The shimmy only ever plays when someone presses the button, and it has no audio.
