---
id: model-a-form
lang: en
title: Model a form without outlines
competency: DRW-11
level: intermediate
prerequisites: [DRW-10]
status: ai-reviewed
sources: [B-03, B-05, S-16]
---

# Model a form without outlines

Do your gradients look blurry or dirty? Good modeling does not start with a gradient, but with a few flat tones in the right place. In this lesson you will learn to lay them down, then blend them, until you can remove every line.

## Goals

By the end, you will be able to:

- divide the light into planes of flat gray;
- give these planes the right shape and the right order;
- blend their edges without dirtying the grays;
- make a form readable with no outline at all.

## What you need

The ball file from the lesson "Separate light and shadow", at **1800 × 1200 px**, and your nine grays. You also need a soft round brush whose opacity you can lower, the ellipse tool, the fill tool and the color picker. Krita is free and works well.

No longer have the file? Do exercise 1 of "Separate light and shadow" again first.

## The key move

**Lay the planes down in flat grays, from darkest to lightest. Blend their edges only at the end.**

## Understand it

A surface is very light when it faces the lamp. The more it turns away, the darker it gets. The drop is almost invisible at first, then faster and faster as you approach the shadow.

![Ball without an outline. From the lamp toward the shadow, four curved bands carry grays 8, 7, 6 and 5, then the form shadow carries gray 3. The shadow on the floor carries gray 2.](fig-1-planes.svg)

| Plane | Gray | V |
|---|---|---|
| Full light | **8** | 88 |
| Medium light | **7** | 75 |
| Light half-tone | **6** | 62 |
| Dark half-tone | **5** | 50 |
| Form shadow | **3** | 25 |

In the previous lesson, gray 5 stayed empty to separate two masses. Now it serves as a passage, just before the shadow. The two masses stay readable, because the passage from gray 5 to gray 3 stays narrow.

### The shape of the planes depends on the form

![Four forms under the same light. A, ball: curved bands. B, cylinder: straight parallel bands, top in a single gray. C, cone: bands starting at the tip. D, box: one gray per face.](fig-3-forms.svg)

The planes follow the same rule as the terminator:

- **A, ball**: curved bands, all turned the same way;
- **B, cylinder**: straight bands, parallel to the axis; its top is flat, so it has a single gray;
- **C, cone**: bands that start at the tip;
- **D, box**: a single gray per face.

### An edge does not need a line

You see an object because it is lighter or darker than what surrounds it. With flat planes, the gray 4 floor is darker than all of the light and lighter than the shadow, so the ball stands out everywhere. After blending, the edge may fade a little at both ends of the terminator. That is fine if the passage stays short.

### Try it

Set three planes by eye. The second ball shows your grays blended: a plane out of order often shows up there as a patch.

<!-- interactive: tone-planes -->

## Step by step

![Four steps: the ball in two grays, the light half-tone added, the four light planes, then the blended planes.](fig-2-steps.svg)

1. **Prepare.** Fill the floor with gray 4. On the ball layer, change the whole light area from gray 8 to gray 5 with the fill tool. If a thin light line remains, raise the fill tolerance a little. Lock the transparency of this layer: nothing will go past the circle.
2. **The first plane.** Work in three moves:
   - on a new layer, draw a filled ellipse using the measurements in the table, then rotate it 37 degrees clockwise around its center;
   - select its contents (in Krita: right-click the layer, "Select Opaque"), hide that layer, go back to the ball layer and fill the selection with gray 6;
   - deselect. With the fill tool set to this layer only, fill the space between the ellipse and the outline, on the lamp side, with gray 6. If the gray spills, undo and make the ellipse slightly longer.
3. **The other planes.** Do the same with gray 7, then gray 8. For gray 8, the space near the outline is very thin, about 16 px: zoom in before you fill it. Hide the lines layer and squint: the ball should already look round.
4. **Blend.** Duplicate the ball layer and hide the copy. Pick up the gray of one plane with the color picker. With a soft brush about 60 px wide, at about 30% opacity, follow the edge between it and the next plane. Repeat with the gray from the other side. For the terminator, use about 30 px: the passage must stay narrow.
5. **Reflected light.** In the form shadow, go very lightly with gray 4 along the outline opposite the lamp. The shadow stays darker near the terminator. Stop before V 32: the edge must stay darker than the floor.

| Plane | Size of the ellipse | Center, from the left and top |
|---|---|---|
| Gray **6** | 155 × 575 px | (620, 490) |
| Gray **7** | 135 × 510 px | (570, 450) |
| Gray **8** | 95 × 355 px | (510, 405) |

*The grays, the limits of the planes, the dark-to-light order, the opacity and the brush size are the academy's own choices.*

## Tips

- **Start with three tones.** Light, half-tone, shadow: if the form already reads, add the others.
- **Use a wide brush, but narrower than the band.** Too small, it leaves marks. Too large, it wipes out the plane.
- **Keep the copy from before blending.** You can compare, and recover a plane you lost.
- **Blend toward both neighbors, not over the whole plane.** The center of each plane keeps its exact gray.

## Common mistakes

![Three balls. A is well modeled. B is dark all around and light in the center. C has light areas almost as dark as the shadow.](fig-4-mistakes.svg)

| What you see | Likely cause | Fix |
|---|---|---|
| **B**: the ball looks like a cushion | The tones follow the outline, not the lamp | Start again from the terminator: all the bands have the same tilt |
| **C**: the ball looks dull | The grays in the light are too close to the shadow | Go back to grays 8, 7, 6 and 5 |
| The gradient is dirty | You blended before placing the planes | Lay the flat planes again (steps 1 to 3), then blend one edge at a time |
| The edge disappears | The floor has the same gray as the object | Make the floor lighter or darker |

## Exercises

**1. Basic.** Model the ball from the step-by-step, then hide all the lines.

**2. If you are stuck.** Keep three tones. Fill the whole light area with gray 6. Place a single ellipse: the gray 7 one from the table, but filled with gray 8, then also fill the space on the lamp side. The shadow keeps gray 3. Blend only the edge between 8 and 6.

**3. By eye.** Take a photo of an egg or a potato under a single lamp, then turn the photo gray. Next to it, paint the object with five flat grays, without drawing an outline. Squint at both images: the same masses should stand out.

**4. Go further.** Model a cylinder and a cone lit from the left. Use the figure with the four forms to orient the bands.

**5. For your project.** Choose an object from your idea. Lay down its planes in flat grays, blend only the curved parts and delete the lines layer. **Keep this image:** it will go into your still life.

## Check it yourself

Take the ball from exercise 1, then answer yes or no.

- [ ] With the color picker, V is within 5 points of 88 at point (510, 405), of 75 at (585, 463), of 62 at (652, 513) and of 50 at (724, 568).
  > Go back to the copy of the layer and correct the plane farthest from the table.
- [ ] On the copy from before blending, all the bands have the same tilt as the terminator.
  > Lay the band that follows the edge of the ball again in flat gray, then blend again.
- [ ] In the form shadow, outside the blended passage at the terminator, V stays at 32 or less.
  > Go over the reflected light with gray 3: it is too strong.
- [ ] At actual size, no step shows in the light.
  > Go over the step with an in-between gray, following the band.
- [ ] With the lines hidden, you can follow the whole edge of the ball, except perhaps at both ends of the terminator.
  > On the light side, make the plane lighter. On the shadow side, go over the edge again with gray 3.

Got a "no"? Fix that one place. There is no grade.

*The limits of 5 points and V 32 are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, model a ball lit from the right, without rereading the lesson. Check it, then compare it with the first one.

## References

- Harold Speed, *The Practice and Science of Drawing* (B-03), chapter IX: three masses of tone to begin with, then large planes, smaller ones, and blended edges. [Full text](https://www.gutenberg.org/ebooks/14264).
- David Briggs, *The Dimensions of Colour* (S-16): [2.2](http://www.huevaluechroma.com/022.php) for how light falls off as the surface tilts, the halflight zones and the terminator on different forms; [2.3](http://www.huevaluechroma.com/023.php) for reflected light.
- John Ruskin, *The Elements of Drawing* (B-05), exercise VIII: drawing a round stone through its tones, without starting from the outline. [Full text](https://www.gutenberg.org/ebooks/30325).
- The planes in the figures are calculated for a matte surface. The measurements in the table were checked by simulating the fill steps, even with an ellipse 3 px out of place.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
