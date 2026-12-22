---
id: two-point-box
lang: en
title: Build a box in two-point perspective
competency: DRW-05
level: beginner
prerequisites: [DRW-01]
status: ai-reviewed
sources: [B-06, S-04]
---

# Build a box in two-point perspective

A well-built box is the starting point for almost anything: a piece of furniture, a house, a car, a head. In this lesson you will draw one, then check for yourself that it is right.

## Goals

By the end, you will be able to:

- place a horizon and two vanishing points;
- build a complete box, hidden edges included;
- show a box from above, straight on or from below;
- find a mistake without anyone's help.

## What you need

A drawing program with layers, a straight line tool and rulers in pixels. Krita is free and works well. Create an image of **2800 × 2100 px**, and use a mouse or a tablet. Use one layer for construction lines and another for the box.

## The key move

**Every edge that goes away from you aims at a vanishing point. Vertical edges stay vertical.**

## Understand it

Look at a box in front of you with one corner turned towards you. Its edges run in three directions: one vertical and two horizontal.

- **Verticals** stay vertical in the drawing, as long as you are looking straight ahead.
- The horizontal edges running to the left seem to meet at one point, **V1**.
- Those running to the right meet at another point, **V2**.
- V1 and V2 both sit on the **horizon line H**, which marks the height of your eye.

If you tilt your head well up or down, the verticals converge too. That is a different case, and this lesson does not cover it.

## Step by step

![Four steps: the near edge AB below the horizon, lines to V1 and V2, the two visible faces, then the top and the hidden edges.](fig-1-steps.svg)

1. Draw the horizon H. Place V1 and V2 on the left and right edges of the image. Between them and below the horizon, draw a vertical line **AB**: this is the edge closest to you.
2. Lightly join A and B to V1, then to V2.
3. Cut those lines with two verticals, **CD** on the left and **EF** on the right. This sets the width of the two faces.
4. Join C to V2 and E to V1: they cross at **G**, the far corner of the top. Join D to V2 and F to V1 in the same way to find **J**, the far corner of the base. On the box layer, go over the visible edges and leave the hidden ones dashed.

**The check hidden in the construction:** G and J must sit on the same vertical line. You did not choose that; it follows from everything else. If they are out of line, one of your lines is wrong.

## The horizon changes everything

<!-- interactive: two-point-box -->

![Three boxes: box 1 above the horizon shows its underside, box 2 crossed by the horizon shows neither top nor underside, box 3 below the horizon shows its top.](fig-2-horizon.svg)

| Box | Position | What you see |
|---|---|---|
| 1 | Above the horizon | The underside, like a high cupboard |
| 2 | Crossed by the horizon | Neither top nor underside, like a wardrobe at eye level |
| 3 | Below the horizon | The top, like a carton on the floor |

The construction is the same everywhere; only the edges you go over change. Above the horizon, go over DJ and FJ and leave CG and EG dashed. When the horizon crosses the box, all four are hidden. GJ is always hidden.

## Tips

- **Move V1 and V2 apart.** When they are too close, the box looks stretched, as if seen from too near. Make the image wider if you need to, and crop it at the end.
- **Lower the opacity of the construction layer.** You draw the box on top without erasing anything.
- **Freehand, start at the corner and look at the vanishing point, not at the cursor.** Your hand follows a target more easily. *(The academy's own suggestion: try it and keep what works for you.)*
- **Always draw the hidden edges while you are learning.** They give you the G–J check.
- **Save perspective assistants for later.** Krita has some for one or two vanishing points. Build a few boxes without them first, so you understand what they do. *(The academy's own choice.)*
- **Flip the view to check your work.** A mistake your eye had stopped noticing often stands out. In Krita, press M. *(The academy's own suggestion.)*

## Common mistakes

| What you see | Likely cause | Fix |
|---|---|---|
| The box gets wider towards the back | An edge misses its vanishing point | Extend each edge with the line tool |
| The box leans | A vertical is tilted | Compare it with a vertical guide dragged from the ruler |
| G and J do not line up | A line aims at the wrong point | Check all eight lines: A and B to V1 and V2, C and D to V2, E and F to V1 |
| The box looks distorted | V1 and V2 are too close | Spread them out or draw smaller |

## Exercises

**1. Basic.** In one image, draw a horizon, two vanishing points and three boxes: one above, one crossed by the horizon and one below. Use the line tool.

**2. If you are stuck.** Copy figure 1 only, one step per layer. Move on only when the step is right.

**3. Freehand.** Repeat exercise 1 without the line tool, then use it to check.

**4. Go further.** Turn a box into an object: drawers, a door, shelves. Every new horizontal edge parallel to the box aims at V1 or V2. The slopes of a roof follow another rule, covered later.

**5. For your project.** Find something in your idea that fits inside a box. Draw its box with the horizon at two different heights, and note which one tells your scene best.

## Check it yourself

On a new layer, extend your edges with the line tool, then answer yes or no. Mark the exact spot of every "no".

- [ ] V1 and V2 are on the horizon.
  > Move both points onto the same horizontal line.
- [ ] All verticals are parallel to the side of the image.
  > Compare each vertical with a vertical guide and straighten the one that leans.
- [ ] Each horizontal edge, once extended, passes within 30 px of its vanishing point with the line tool, or 100 px freehand.
  > Redraw only the edge that misses, aiming at its vanishing point.
- [ ] G and J are on the same vertical line.
  > Check all eight lines: A and B to V1 and V2, C and D to V2, E and F to V1.
- [ ] The box shows the correct face for its position relative to the horizon.
  > Below the horizon, go over the edges of the top. Above it, those of the underside.

Got a "no"? Fix that one line and draw another box. There is no grade.

*The 30 px and 100 px limits are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, draw three new boxes without rereading the lesson. Check them, then compare them with your first ones.

## References

- G. A. Storey, *The Theory and Practice of Perspective* (B-06): rule 2 for verticals, rule 7 for the vanishing points of horizontal lines, rule 8 for sloping lines, rule 9 for distance, rule 10 for parallels, chapter XXI (text around figure 69) for the cube and the horizon. [Full text](https://www.gutenberg.org/ebooks/20165).
- Krita manual (S-04): [painting with assistants](https://docs.krita.org/en/user_manual/painting_with_assistants.html) and [mirror view](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html).
- The alignment of G and J was checked by calculation when the figures were made.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
