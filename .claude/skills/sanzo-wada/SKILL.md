---
name: sanzo-wada
description: "Real color combinations from Sanzo Wada's A Dictionary of Color Combinations (Volume 1: 348, Volume 2: 233), with names, hex and CMYK. Use when someone mentions Sanzo Wada, Haishoku Soukan or the Japanese color combination book, gives a combination number, or wants a palette that is vintage, Japanese, 1930s, muted, seasonal or curated rather than generated, for a building, drawing, board, slide, logo, page or outfit. Also use to find a proven palette around a color or material they already have."
---

# Sanzo Wada color combinations

Wada (1883–1967) was a Japanese painter, costume designer and color researcher. In the 1930s he published numbered color combinations, now sold as two small books. They are a reference, not a rule book: people flip through, pick a number and use it. This skill does the flipping.

The value is that each palette was chosen by a trained eye. So pick a real combination and cite its number. Do not recall one from memory, because the numbers and names are easy to get wrong, and do not present a changed or invented palette as Wada's.

## Find a palette

Run `python3 scripts/wada.py` from this skill's folder. Add `--vol 2` for Volume 2; the default is Volume 1.

| They have | Run |
|---|---|
| A number | `show 42` |
| A color name | `color "raw sienna"` |
| A color or material already fixed | `match D6C5A8` or `match D6C5A8 8A9A8B` |
| A feeling or hues in mind | `find --size 3 --want blue,orange --avoid violet --feel soft --min-span 0.3` |
| A month or season | `month april` (Volume 2) |
| No idea yet | `random --size 3` |
| A choice to make by eye | `sheet 42 118 201 --out options.svg` |
| A palette to use | `export 42 --format css`, or `json`, `csv`, `ase` (Adobe swatches) with `--out` |

- `--feel`: soft (no strong color), bold (two or more strong), light, dark.
- `--want` and `--avoid`: pink, red, orange, yellow, green, teal, blue, violet, brown, dark-neutral, light-neutral.
- `match` prints the distance of the worst fit. Under 3 is close. Above about 5 is visibly different, so say so.

Without Python, search `references/volume-1.md` or `references/volume-2.md`.

## Steps

1. Note what is fixed: materials, brand colors, sky, plants, and where it will be seen.
2. Search, then shortlist two or three that differ clearly from each other.
3. Give each color a job (next section).
4. Show a sheet, or better, the colors on the real thing. Recommend one and say why in a sentence.
5. Hand over the volume, number, color names, hex, and each color's job. List anything you changed.

If a fixed color is close but not equal to Wada's, keep the person's color and swap it in. Call the result "based on no. 42".

## Give each color a job

The data lists which colors go together, not how much of each. The amounts and jobs the script suggests are ours, so do not credit them to Wada.

- Large: the lightest or grayest color. Accent: the strongest color, in the smallest area. The rest go between.
- Start near 75/25 for two colors, 60/30/10 for three, 55/22/15/8 for four.
- Flip it for a dark scheme: the darkest color becomes the large one.
- Many combinations have no text color. If `show` finds no pair at 4.5 contrast, add a near-black or near-white for text and say it was added.
- Adding white, paper or a plain gray around a palette is fine. Adding another hue makes it a different palette.

**Buildings:** put large, quiet colors on walls and real materials, and the accent on doors, stairs or one volume. Match the closest palette color to the actual brick, wood or concrete first, then take the others from the same combination. Hex is for screens and renders. For paint, compare a physical sample with the book.

**Drawings and boards:** one combination for the whole set, with each color meaning one thing throughout. Use the darkest color for cut faces and lines.

**Charts:** these palettes were not made for data. Check that colors stay apart for color-blind readers and add labels.

## What his palettes have in common

Measured on all 348 Volume 1 combinations, compared with random groups of the same colors. These are our measurements, not Wada's words. Use them to judge or adapt a palette.

- **Opposites are welcome.** Red with green, blue with orange and red with teal each appear about 1.4 to 1.5 times as often as chance. About 7 in 10 threes and 8 in 10 fours mix warm and cool.
- **Same-family pairs are rare.** Orange with orange, red with red and blue with blue appear about half as often as chance. He seldom does tone on tone.
- **Usually one strong color.** Half the pairs and threes have exactly one strong color. Only 8 of the 120 threes are strong throughout.
- **Dark neutrals go with warm colors.** Black and near-black meet orange 1.8 times as often as chance and red 1.5 times, but blue only a third as often.
- **Quiet surprises:** pale gray with pink, and pink with violet, each about 1.7 times chance.
- **Yellow is the glue.** It is the most used family, from cream to ocher. Most used single colors: Black (23), Raw Sienna (19), Pale Lemon Yellow (19), Sulpher Yellow (18).
- **More colors, more range.** The usual gap from lightest to darkest (0 to 1) grows from 0.23 for pairs to 0.34 for threes and 0.41 for fours. That is only slightly more than chance, so check lightness yourself.

To make something in his spirit: take two opposite hues, soften one into a tint or an earth tone, keep one strong, and add a cream or a near-black. Label it "in the style of Wada".

## Be honest about the data

- Hex values are conversions from the book's print recipe (CMYK). Other sites show different hex for the same name, and none is official. For print, start from the CMYK values.
- Volume 1 data is internally consistent: 120 pairs, 120 threes, 108 fours. Volume 2 comes from one fan transcription that was not cross-checked, and entries 73–233 are the least certain. `[hex estimated]` marks 19 Volume 2 colors whose hex we estimated.
- Odd spellings such as "Sulpher", "Antwarp" and "Cerulian" are in the source data. Search is forgiving, so either spelling works.
- History, editions and where sources disagree: `references/sources.md`. Read it before stating dates or facts about Wada or the books.
