---
id: value-scale
lang: en
title: Set your values
competency: DRW-09
level: beginner
prerequisites: [DRW-01]
status: ai-reviewed
sources: [S-16, S-18, B-03, B-04, B-05, B-09, S-04]
---

# Set your values

Does your drawing look flat or muddy? The problem often comes from its values, meaning its lights and darks. In this lesson you will learn to make nine even grays by eye, then check them with numbers.

## Goals

By the end, you will be able to:

- find the middle gray between two grays;
- build a scale of nine even values;
- give a number to a light or dark area of an image;
- avoid two traps: neighboring grays and vivid colors.

## What you need

A drawing program with layers, rulers in pixels, a rectangular selection, a color picker tool and a color selector that shows **HSV** (or HSB). Krita is free and works well. Create an image of **2700 × 1300 px** with a white background: it will hold three strips, each 300 px high.

## The key move

**Find the middle first, then cut each gap in half.**

## Understand it

**Value** tells you how light or dark an area is. To talk about values, we place them on a scale. Ours has nine boxes: **1** is black, **9** is white and **5** is middle gray.

Even means that the jump between two neighboring boxes always **looks** the same. Choosing nine grays at once is hard. Finding a middle is much easier, and you only have to repeat it.

### Neighbors fool your eye

This is called **simultaneous contrast**.

![Two squares of the same gray. A sits on a dark background and looks lighter. B sits on a light background and looks darker.](fig-2-context.svg)

The two small squares are exactly the same gray. So always judge a value together with what surrounds it.

### V measures grays well, but not colors

The selector gives three numbers. **H** is the hue. **S**, saturation, is 0 for a gray. **V**, brightness, goes from 0 to 100. Despite its name, V is not value in the drawing sense.

For a gray, V is all you need: equal steps of V give jumps that look fairly even.

For a color, V is misleading.

![Three vivid colors above a gray that is just as light. A, yellow: an almost white gray. B, red: a middle gray. C, blue: a dark gray.](fig-3-colors.svg)

This yellow, this red and this blue all have V 100. Yet their values run from almost white to dark gray.

## Step by step

![Three strips. A holds boxes 1, 5 and 9. B adds boxes 3 and 7. C holds all nine boxes, from black to white.](fig-1-method.svg)

Work by eye: look at neither the numbers in the selector nor the position of the slider. Use one layer per strip. Place the strips 100, 500 and 900 px from the top: the white between them keeps them from affecting each other.

For each box, select a rectangle using the rulers, then fill it. To change a gray, pick another one and fill the box again. The boxes in a strip touch each other, with no gap and no outline.

1. **Strip A, three boxes of 900 px.** Fill the first with black and the last with white. In the middle, look for the gray that seems as far from black as from white. This is box 5.
2. **Strip B, five boxes of 540 px.** Pick up your three grays with the color picker, for boxes 1, 5 and 9. Look for box 3, halfway between 1 and 5, then box 7, halfway between 5 and 9.
3. **Strip C, nine boxes of 300 px.** Reuse your five grays. Find boxes 2, 4, 6 and 8 in the same way.
4. **The check.** Sample each box with the color picker and read V.

| Box | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| **Target V** | 0 | 12 | 25 | 38 | 50 | 62 | 75 | 88 | 100 |

*This table is simplified: on the lightness scale L, designed around the eye, its jumps range from 11 to 15 points.*

Practice here before moving to your own program. The numbers stay hidden until you check.

<!-- interactive: value-scale -->

## Tips

- **Squint.** Details fade and the big differences in value stand out.
- **Keep the same background from start to finish.** If the background changes, the same grays look spaced differently.
- **Save your nine grays in a palette.** You will use them throughout this module.
- **To estimate the value of a color, turn a copy of the image gray**, using your program's "desaturate" or "grayscale" setting. In Krita, press Ctrl + Shift + U, then choose one of the "Luminosity" options. The result is close for soft colors, but too dark for a very vivid red or blue. Avoid "Lightness", which gives vivid yellow and vivid blue the same gray.

## Common mistakes

| What you see | Likely cause | Fix |
|---|---|---|
| Two dark boxes blend together | They are too close | Check box 3 first, halfway between 1 and 5, then boxes 2 and 4 |
| A big jump near white | Box 5 is too dark | Correct box 5 first, then 7, then 6 and 8 |
| A gray looks blue or pink | S is not 0 | Set S back to 0 |
| Everything looks dull | True black or true white is missing | Set box 1 back to V 0 and box 9 to V 100 |

## Exercises

**1. Basic.** Make the three strips by eye. Before correcting anything, write down V for all nine boxes of strip C. Then correct a copy of the image with the table.

**2. If you are stuck.** Fill boxes 1, 3, 5, 7 and 9 with the numbers from the table. Look for only the other four by eye.

**3. By eye.** Take a photo of a simple object near a window and turn a copy of it gray. Blur it slightly, choose five nearly flat areas and give each one a number from 1 to 9. Then read V with the color picker: the right number is the one with the closest V in the table. You have succeeded if four numbers out of five are right to within one.

**4. Go further.** With a brush, paint a strip that goes from black to white with no visible jump. If a jump shows, go over it with an in-between gray. Then compare it with a gradient made by your program's own tool.

**5. For your project.** Sum up your idea in an image of 800 × 600 px, using five large areas of flat gray taken from your scale. Write down the number of each area. **Keep this image:** it will guide your shadows and your composition.

## Check it yourself

Use the V numbers you wrote down in exercise 1, before correcting, then answer yes or no.

- [ ] Box 1 is at V 0 and box 9 is at V 100.
  > Set these two numbers again: they mark the ends of the scale.
- [ ] Box 5 is between V 45 and V 55.
  > Correct it before the others: they depend on it.
- [ ] The other boxes are within 5 points of the target V.
  > Correct in this order: 3 (middle of 1 and 5), 7 (middle of 5 and 9), then 2, 4, 6 and 8, each at the middle of its two neighbors.
- [ ] Between two neighbors, V rises by 8 to 17 points.
  > Too small a jump blends two boxes together; too big a jump makes a step. Move the box farthest from its target V.
- [ ] S is 0 in all nine boxes.
  > Set S back to 0: you are then comparing only light and dark.
- [ ] When you squint, you can still tell all nine boxes apart.
  > Lighten the lighter of the two boxes that blend together, or darken the darker one. If their numbers are right, turn up the screen brightness or reduce reflections.

Got a "no"? Fix that box, then check again the ones that depend on it. There is no grade.

*The limits of 5, 8 and 17 points, and the one in exercise 3, are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, make strip C again by eye, without rereading the lesson. Count the boxes within 5 points of the target V, then compare with the V numbers you wrote down in exercise 1.

## References

- David Briggs, *The Dimensions of Colour* (S-16): [1.3](http://www.huevaluechroma.com/013.php) for value, the effect of the background and squinting; [8.1](http://www.huevaluechroma.com/081.php) for Denman Ross's scale of nine values and how to build it by halving.
- W3C, [*CSS Color Module Level 4*](https://www.w3.org/TR/css-color-4/#cie-lab) (S-18): the lightness scale L, whose equal steps look equal.
- Arthur W. Dow, *Composition* (B-04): chapter XII for finding middle gray, XIII for the scale of five, then seven values. [Full text](https://www.gutenberg.org/ebooks/45410).
- A. H. Munsell, *A Color Notation* (B-09): estimates of middle gray vary from person to person. [Full text](https://www.gutenberg.org/ebooks/26054).
- John Ruskin, *The Elements of Drawing* (B-05): exercise III for the even gradation from white to black. [Full text](https://www.gutenberg.org/ebooks/30325).
- Harold Speed, *The Practice and Science of Drawing* (B-03): half-closing your eyes to judge values. [Full text](https://www.gutenberg.org/ebooks/14264).
- Krita manual (S-04): [Desaturate filter](https://docs.krita.org/en/reference_manual/filters/adjust.html).
- The grays in the figures are computed. The steps in the table were checked on the L scale.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
