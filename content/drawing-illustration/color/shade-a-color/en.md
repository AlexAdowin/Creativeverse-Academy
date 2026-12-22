---
id: shade-a-color
lang: en
title: Shade a color
competency: DRW-17
level: intermediate
prerequisites: [DRW-10, DRW-15]
status: ai-reviewed
sources: [S-16]
---

# Shade a color

Do your shadows look gray and dull, or far too bright? In this lesson you will learn to find the right shadow color, then check it with numbers.

## Goals

By the end, you will be able to:

- make a series of five tones, from light to shadow;
- spot a shadow that is too gray or too vivid;
- paint a simple form whose color stays believable;
- tell when the rule is no longer enough.

## What you need

A drawing program whose color picker shows **HSV** (also called HSB). Not HSL: saturation does not mean the same thing there. A version for paint is included below.

## The key move

**In shadow, keep the hue and the saturation. Lower only the brightness.**

## Understand it

An orange ball is still orange when it moves into shadow. It simply sends back less light, in the same proportions of red, green and blue.

In HSV, that means:

- **H**, hue: constant;
- **S**, saturation: constant;
- **V**, brightness: goes down.

Watch out for two similar words. **Saturation** stays fixed, but **chroma**, the strength of the color compared with a gray of the same value, drops along with the light. That is why a correct shadow looks less colorful without being gray.

![Three rows of five tones, light to dark. A keeps the same saturation. B turns gray. C becomes more and more saturated.](fig-1-series.svg)

| Row | What changes | Effect |
|---|---|---|
| **A** | Only V drops | The same material with less light |
| **B** | V and S drop | The shadow looks dirty or dusty |
| **C** | V drops, S rises | The shadow seems to burn or glow |

## Step by step

![Three cubes lit from above. A looks like a single color. B has gray dark faces. C has dark faces that are too saturated.](fig-2-cubes.svg)

1. Pick the color in full light. Here: H 15, S 70, V 90.
2. Leave H and S alone. Lower V to get four more tones: 72, 54, 36 and 20.
3. Draw a cube. Give tone 1 to the brightest face, tone 3 to the next one and tone 5 to the face in shadow.
4. Compare it with cubes B and C: only A looks made of a single material.

## Tips

- **Black is not forbidden in digital work.** A black layer with some transparency, in RGB mode, keeps H and S and lowers only V. It is an exact shortcut.
- **In paint, black alone dulls the color.** It weakens the color faster than it darkens it. Add back a little of the pure color to make up for it, and correct the hue if it has drifted.
- **Darken every object by the same ratio.** If the shadow halves V on the ball, it also halves it on the table, under the same light.
- **Judge a shadow next to the light, never on its own.** A color looks different depending on its neighbors.

## Common mistakes

| What you see | Likely cause | Fix |
|---|---|---|
| Gray, dirty shadow | S dropped along with V | Set S back to its starting number |
| Garish shadow | S went up | Same fix |
| The object seems to change material | H drifted for no reason | Reset H, unless another light explains it |
| Flat form | V steps are too small | Move tones 1, 3 and 5 further apart |

## When the rule is not enough

It describes a matte surface of a single color under a single light. Three cases break away from it:

- **A shiny highlight** takes the color of the light source, not of the object. Some colored metals, such as gold, are an exception *(the academy's own note, not from the cited source)*.
- **A second**, colored light can reach into the shadow and change its hue *(inferred by the academy from sections 10.4 and 10.5)*.
- **A colored light** alters every color in the scene.

Start with the simple series, then add these effects once you can say where the light comes from.

## Exercises

**1. Basic.** Choose three very different colors. For each one, make five tones by changing only V, then paint a cube.

**2. If you are stuck.** Copy row A using the numbers from the step-by-step. Then change only H and do it again.

**3. By eye.** Hide the numbers and make a series of five tones. Show them afterwards to correct yourself.

**4. Go further.** Paint two objects of different colors crossed by the same cast shadow. Apply the same V ratio to both.

**5. Paint version.** Prepare five mixtures, light to dark. Compare black alone with black corrected by a little pure color.

**6. For your project.** Take the main color of your idea and make its shading series. Keep it: it will feed into your palette.

## Check it yourself

Note H, S and V for your five tones, then answer yes or no.

<!-- interactive: shading-series -->

- [ ] H varies by no more than 3 degrees, for a color whose S is at least 40.
  > Set H back to its starting number on the tone that drifted.
- [ ] S varies by no more than 5 points with the numbers showing, or 10 points by eye.
  > Set S back to its starting number. Any lower and the shadow turns gray; any higher and it looks garish.
- [ ] V drops with every tone.
  > Darken the tone that is not darker than the one before it.
- [ ] On the cube, you can tell where the light comes from.
  > Spread the tones of the three faces: use tones 1, 3 and 5.
- [ ] The cube looks made of a single material.
  > Compare H and S on the three faces: one of them has changed.

Got a "no"? Fix that one number and compare before and after. There is no grade.

*These limits are the academy's own choice and will be adjusted after the first trials. In near-black tones and pale colors, the numbers are less reliable because of rounding. H runs in a circle: 359 and 1 are only 2 degrees apart. In paint, judge by eye with the last two points.*

## Second check

In a few days, repeat exercise 3 with a new color without rereading the lesson. Compare your S differences with the first ones.

## References

- David Briggs, *The Dimensions of Colour* (S-16): [10.1, shading series](http://www.huevaluechroma.com/101.php), including shiny highlights, the black layer and black in paint; [10.2, constant ratios](http://www.huevaluechroma.com/102.php); [9.3, HSB space](http://www.huevaluechroma.com/093.php); [10.4, colored light](http://www.huevaluechroma.com/104.php); [10.5, multiple lights](http://www.huevaluechroma.com/105.php); [3.5, simultaneous contrast](http://www.huevaluechroma.com/035.php).
- The colors in the figures are computed, and the ratios in row A were checked.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
