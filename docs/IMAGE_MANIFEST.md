# Image manifest

There are two kinds of images: **story art**, which you supply and drop in, and **ornaments**, which were made for the site as hand-written SVGs. Each ornament has a description you can use as a brief if you'd rather paint a raster version. A replacement just needs to keep the same filename, or you can point the CSS/HTML at a new one.

Palette, for matching: soot `#0f0a08`, wood `#1b110d`, burgundy `#5a1824` / `#330d15`, cream `#f3e6cc`, brass `#c9a24f` (highlight `#f3d58a`, shadow `#7a5522`), absinthe green `#8fe04f`.

---

## Story art (drop-in)

| File | Size / ratio | Used where |
|---|---|---|
| `public/art/entrances/{KEY}_FIRST_APPEARANCE.webp` ×12 | 16:9 (1920×1080 or similar) | Cast cards. Abby's is also the hero. |
| `public/art/talking/{KEY}_TALKING.webp` ×12 | 16:9 | "Catch X's eye" reveal. Abby's is the shimmy slot's default still. |
| `public/art/abby/ABBY_DANCE_SLOW.webp` | 16:9, animated, looping | Replaces Abby's still when "Show Abby's shimmy" is pressed. |
| `public/art/abby/ABBY_DANCE_SLOW.gif` (optional) | 16:9 | Used only if the WebP is missing. |

Paths, display names, alt text, bios and lines all live in `js/art-manifest.js`.

---

## Ornaments (`public/ornaments/`)

### `brass-corner.svg` — 64×64
An art-deco corner bracket in a brass gradient: a heavy outer L with a rounded inner corner, a thin parallel inner L, two quarter-arc flourishes, a brass rivet at the bend and a small diamond. The CSS mirrors it to all four corners of the hero mirror frame and the drinks menu card.
*Raster brief:* "Polished antique brass art-deco corner bracket, top-left orientation, transparent background, warm highlights, slight tarnish in the recesses, flat front view."

### `brass-rule.svg` — 480×32
A section divider: twin brass hairlines fading out at both ends, with a pair of small scalloped bat wings in the middle around one absinthe-green drop. It sits under "House Drinks" and "Tonight's Crowd".
*Raster brief:* "Horizontal brass divider with tiny scalloped bat wings flanking a single glowing green droplet, transparent background, symmetrical, jewellery-like detail."

### `glass-loose-lips.svg` — 96×96
A coupe glass outlined in brass, filled with rosy-red liquid, with a lipstick kiss on the rim. It's the icon for the Loose Lips drink.
*Raster brief:* "Coupe cocktail glass with ruby-pink drink and a lipstick print on the rim, brass outline illustration style, transparent background."

### `glass-cold-read.svg` — 96×96
A rocks glass outlined in brass, holding frosted absinthe-green liquid with a pale swirl, one translucent ice cube and a few frost sparkles. It's the icon for Cold Read.
*Raster brief:* "Frosted rocks glass with swirling absinthe-green drink, one ice cube, cold mist sparkles, brass outline style, transparent background."

### `glass-on-the-house.svg` — 96×96
A shot glass outlined in brass, holding amber liquid and tied with a burgundy ribbon bow, whose tail curls into a little cream receipt strip. It's the icon for On the House.
*Raster brief:* "Amber shot glass tied with a burgundy satin bow, the ribbon tail turning into a curled paper receipt, brass outline style, transparent background."

### `bottle-shelf.svg` — 1200×160
A silhouette of a back-bar shelf: a row of mixed bottle shapes in near-black, each with a thin coloured glint (green, ruby, sapphire, amber, violet), standing on a brass-edged wooden shelf. It sits above the drinks menu so the card looks like it's propped under the bar.
*Raster brief:* "Back-bar bottle shelf silhouette at night, bottles nearly black with thin jewel-coloured rim light, brass shelf edge, wide panoramic strip, transparent above the shelf."

### `bat-sigil.svg` — 64×64 (also `favicon.svg`)
The house emblem: a generic fruit-bat silhouette with spread wings over a small green cocktail glass, in brass. It's used in the top bar, the placeholders, the Play button and the footer.
*Raster brief:* "Small brass emblem of a cute fruit bat with spread wings above a green cocktail glass, enamel-pin style, transparent background."

---

## CSS-only effects (no image files)

- **Soot-black wood:** layered `repeating-linear-gradient` planks and grain on `body`.
- **Burgundy booth tufting:** radial-gradient buttons and pillowing on the cast section.
- **Receipt:** cream paper with faint ruling, torn zig-zag edges (CSS mask), a CSS barcode, and a double-ruled red-ink stamp. When motion is allowed, the receipt prints in line by line and then the stamp lands.
- **Green bar sign:** "Lightweight" glows absinthe green and flickers on once when the page opens.
- **Drink glow:** a soft halo the colour of each drink follows the pointer across its menu row.
- **Brass plaques:** gradient nameplates with two screw heads under each framed regular.
