---
id: vary-edges
lang: en
title: Vary your edges
competency: DRW-12
level: intermediate
prerequisites: [DRW-11]
status: ai-reviewed
sources: [B-03, S-16]
---

# Vary your edges

Is your object well modeled, yet it looks like a sticker? Its edges are probably all equally sharp. In this lesson you will learn to choose where an edge cuts, where it softens and where it disappears.

## Goals

By the end, you will be able to:

- recognize a sharp, soft or lost edge;
- choose the state of an edge from the neighboring grays, the form and the distance;
- soften or lose an edge without damaging the form;
- bring several objects together in a black and white still life.

## What you need

The modeled ball file from the lesson "Model a form without outlines", at **1800 × 1200 px**, with its layers: floor, cast shadow, ball and lines. You also need a soft brush and a soft eraser. Krita is free and works well.

No longer have the file? Do exercise 1 of "Model a form without outlines" again first.

## The key move

**Before you touch an edge, compare its two grays.**

- Equal: the edge is lost.
- Different: look for what makes the edge. A fold, or an object that stops in front of another, makes it sharp. A curve, or a shadow moving away, makes it soft.

## Understand it

An edge is the limit between two grays. It can be in one of three states:

- **sharp**: the gray changes all at once;
- **soft**: the gray changes little by little, over a certain width;
- **lost**: the two grays are equal, and the edge can no longer be seen.

![Ball lit from the left. A points to its outline on the lamp side, sharp. B marks the passage from light to shadow, soft. C points to the place where the ball meets its shadow on the floor, with no visible edge. D points to the far end of that shadow, soft.](fig-1-edges.svg)

| Edge | Where | State | Reason |
|---|---|---|---|
| **A** | Lit outline | **Sharp** | The ball stops there, in front of a much darker floor |
| **B** | Terminator | **Soft** | The surface turns little by little |
| **C** | Ball against its cast shadow | **Lost** | The two shadows have the same gray |
| **D** | Far end of the cast shadow | **Soft** | The shadow softens as it moves away from the ball |

*Keeping A sharp and losing C are the academy's own choices: they make the ball readable and settle it on the floor.*

### A fold gives a sharp edge, a curve gives a soft one

![Three forms lit from the left. A, box: the light stops abruptly at the corner. B, box with rounded corners: a narrow band of blended grays. C, cylinder: a wide passage.](fig-2-forms.svg)

- **A, box**: the corner is crisp, so the edge is sharp;
- **B, rounded box**: the curve is tight, so the passage is narrow;
- **C, cylinder**: the curve is wide, and so is the passage.

### A cast shadow softens with distance

A lamp has a certain width. At the edge of the shadow, only part of the lamp is hidden, so the gray there is in between. This zone gets wider as the shadow moves away from the object, or when the lamp looks larger.

For our 600 px ball and a 20 cm lampshade 2.3 m away, the calculation gives about **110 px** at the far end of the shadow and **20 px** along its long sides. It is narrowest under the ball, on the left: less than 10 px.

### Alternate

Harold Speed advises mixing the two. If everything is sharp, the image feels stiff; if everything is blurry, it lacks strength. Follow a sharp edge with your eye: is there a place where it could soften?

The sharpest accent does not have to be on the main subject. Speed notes that Venetian painters often placed it on a secondary detail, such as a piece of cloth, next to a face with soft edges.

### Try it

Each edge has three possible states. Try them all: the wrong choices show clearly what each edge is for.

<!-- interactive: edge-choice -->

## Step by step

![Four steps: the modeled ball with a sharp shadow, the cast shadow in the same gray as the form shadow, the far end of the shadow softened, then the right edge of the ball slightly softened.](fig-3-steps.svg)

1. **Prepare.** Save a copy of your file, then work in that copy. Hide the lines layer.
2. **Lose an edge.** Work in two moves:
   - on the cast shadow layer, take the fill tool, set to this layer only and with a low tolerance. Click in the large ellipse, outside the black part, to fill it with gray 3;
   - on the ball layer, check that the transparency is locked. With a soft 60 px brush, at 100% opacity, go over the reflected light with gray 3, where the ball meets the cast shadow.

   The edge disappears. The contact shadow, in gray 1, stays visible under the ball.
3. **Soften the cast shadow.** Go back to its layer and check that its transparency is not locked. Take a soft eraser, at about 30% opacity:
   - at the far end of the shadow, a 200 px eraser, centered on the edge;
   - along the two long sides, a 40 px eraser;
   - under the ball, on the left, touch nothing.

   Make 5 to 8 passes, no more. The eraser only softens the inside of the shadow: make it about twice as wide as the soft edge you want.
4. **Soften the dark edge.** On the ball layer, unlock the transparency. With a soft 20 px eraser, follow the right edge, from the top of the terminator down to the cast shadow. One or two passes are enough. Then lock the transparency again.
5. **Look at the whole.** View the image at 25%. The ball should read at first glance, even without the lost edge.

*Gray 3 for the cast shadow, the opacity, the eraser size and step 4 are the academy's own choices.*

## Tips

- **Start with sharp edges.** While you are learning, Speed would rather see edges too crisp than too blurry: a construction mistake then shows at once.
- **Look at the whole, not at each edge.** If you stare at one detail, its edge almost always looks sharp. Squint at the whole scene to see edges get lost.
- **Change the gray before you soften.** An edge is lost when its two grays are equal. Softening is not enough: two tones still show.
- **Keep a landmark near a lost edge.** Here, the contact shadow shows where the ball sits.

## Common mistakes

![Three balls. A has varied edges. B has only sharp edges, even between the grays of the light. C is blurry everywhere.](fig-4-mistakes.svg)

| What you see | Likely cause | Fix |
|---|---|---|
| **B**: the ball looks cut out of paper | All the edges are sharp | Blend the terminator, then the far end of the shadow |
| **C**: the ball looks out of focus | Everything was softened | Start again from the original file, make a new copy and keep the lit outline sharp |
| A pale patch appears near the lost edge | The eraser touched the cast shadow: the floor shows through | Repaint that spot in gray 3 on the cast shadow layer |
| The ball floats | The contact shadow is gone | Put it back in gray 1 on the cast shadow layer |

## Exercises

**1. Basic.** Follow the step-by-step: lose C and soften D. Check that A is still sharp and B still soft.

**2. If you are stuck.** Lose only C, with steps 1 and 2. To have a model, set A to sharp, B to soft and C to lost in the tool, then keep its picture next to yours.

**3. By eye.** Take a photo of an egg or an apple on a dark table, under a single lamp. Turn the photo gray. On a layer above it, trace the edges while squinting: sharp edges in red, soft edges in blue, nothing on lost edges. Check two of the places you left empty with the color picker: the two grays should be close.

**4. Go further.** Draw a box and a cylinder under the same lamp, on the left. Give the corner of the box a sharp edge and the cylinder a wide passage.

**5. For your project: the still life.** This is the piece you make for module 3. In an 1800 × 1200 px image, bring three objects together: a box, a cylinder and the object from your idea that you modeled in the previous lesson.
   - Keep the lamp of the object you already modeled and draw its direction on a layer.
   - Lay the objects down in flat grays. Place one object in front of another.
   - Add the cast shadows. For the box and the cylinder, put similar objects under a lamp and observe the shape of the shadow. Each shadow points away from the lamp and touches its object.
   - Model the curved parts.
   - Choose the state of each edge. Keep at least one sharp edge, one soft and one lost.

   **Keep this image and its file:** it shows everything you learned in this module.

## Check it yourself

Take the ball from exercise 1, then answer yes or no.

- [ ] With the color picker, V differs by 5 points at most between the ball, at point (880, 770), and its cast shadow, at point (930, 800).
  > Go over both sides with gray 3 again, then measure once more.
- [ ] The contact shadow is intact: under the ball, at point (700, 858), V stays at 12 or less.
  > Put the contact shadow back in gray 1: a 210 × 90 px ellipse, centered at (700, 820), on the cast shadow layer.
- [ ] At the far end of the cast shadow, at height 820, V goes from 25 to 38 over at least 40 px.
  > Redraw the 930 × 250 px ellipse, centered at (1060, 820), in gray 3, then the contact shadow in gray 1. Erase again in 5 to 8 passes.
- [ ] The lit outline is intact: at actual size, it is sharp, with no halo.
  > Take the ball layer from the original file, then do steps 2 and 4 again.
- [ ] At 25%, no sharp line separates light from shadow on the ball.
  > Lock the transparency of the ball, then blend the terminator more with a soft 30 px brush.

Got a "no"? Fix that one place. There is no grade.

*The limits of 5 points, V 12 and 40 px are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, open your still life. On a layer above it, trace the sharp edges in red and the soft edges in blue. For each one, state the reason: the neighboring grays, the form or the distance. Fix those that have none.

## References

- Harold Speed, *The Practice and Science of Drawing* (B-03), chapter XIII, "Variety of Edges": alternating sharp and soft edges, accents on secondary parts, seeing the whole, and the advice to students. [Full text](https://www.gutenberg.org/ebooks/14264).
- David Briggs, *The Dimensions of Colour* (S-16): [1.3](http://www.huevaluechroma.com/013.php) for squinting; [2.2](http://www.huevaluechroma.com/022.php) for the terminator, soft on a curve and crisp on a fold; [2.3](http://www.huevaluechroma.com/023.php) for the edge of the cast shadow, which widens with distance and with the apparent size of the lamp.
- The widths of 110 and 20 px are calculated for the ball in the lesson and a lamp seen under 5 degrees. The effect of the eraser was simulated, not tried in a program.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
