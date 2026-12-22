---
id: objects-in-space
lang: en
title: Place objects in a room
competency: DRW-08
level: intermediate
prerequisites: [DRW-05]
status: ai-reviewed
sources: [B-06, B-10, S-04]
---

# Place objects in a room

A tiny wardrobe, a giant chair, a table that floats: these mistakes almost always come from scale. In this lesson you will learn to work it out in pixels, then draw the corner of a room with its furniture.

## Goals

By the end, you will be able to:

- give every object the right size for its place on the floor;
- build a tiled floor in perspective;
- draw a furnished corner of a room using real dimensions;
- spot an object that floats or is out of scale.

## What you need

A drawing program with layers, a straight line tool and rulers in pixels. Krita is free and works well. Create an image of **2800 × 2100 px**, and use a mouse or a tablet. Use one layer for the walls, one for the tiles and one for each piece of furniture. A calculator helps.

## The key move

**Measure the distance from the foot of the object to the horizon: it gives you the scale.**

## Understand it

The horizon is at the height of your eye. For someone standing, let us use **160 cm** (5 ft 3 in). Wherever an object touches the floor, the distance from its foot to the horizon therefore stands for those 160 cm.

![Two groups of three people on the same floor. In A, the horizon passes at everyone's eye level. In B, the two people at the back are too big and look like giants.](fig-1-scale.svg)

In **A**, the horizon cuts everyone at the same height: all three people are the same size and walk on the same floor. In **B**, the two at the back break this rule, so they look like giants.

The calculation is simple:

**height in the image = distance from foot to horizon × real height ÷ 160**

For example, a table 75 cm high has its foot 640 px below the horizon. It is 640 × 75 ÷ 160 = 300 px tall.

If the eye is lower, replace 160 with its height: about 120 cm for someone sitting down. *(Both heights are the academy's own choice; measure yours.)*

<!-- interactive: floor-scale -->

## Step by step

![Four steps: the corner of the room and its walls, the tiled floor, the footprints with their heights, then the furnished room.](fig-2-steps.svg)

Place the horizon 800 px from the top, V1 and V2 on the left and right edges, and M in the middle.

1. **The walls.** The corner of the room is below M, 400 px below the horizon, so 1200 px from the top. The ceiling is 250 cm high: 400 × 250 ÷ 160 = 625 px above the corner. From V2, draw a line through the floor corner and extend it to the left: this is the bottom of the left wall. Do the same with V1 to the right, then for the ceiling.
2. **The tiles.** Draw a horizontal line 800 px below the horizon, so 1600 px from the top. Starting from the vertical line through M, put a point on it every 350 px, on both sides. Join each point to V1 and to V2, extending the lines towards the front and stopping them at the walls. Each tile is a square with sides of about 50 cm: on this line, 350 px stand for 350 × 160 ÷ 800 = 70 cm, its diagonal.
3. **Footprints and heights.** Count the tiles in the table to draw each footprint on the floor. Raise a vertical from the corner closest to you and work out its height.
4. **The furniture.** From the top of that vertical, aim at V1 and V2. Raise the verticals from the left and right corners: they stop on those lines. For the table and the stool, close the top: from the top left to V2, from the top right to V1. Finally, fill the visible faces with an opaque color: the piece then hides the floor, the walls and the furniture on the layers below.

| Piece | Footprint, in tiles | Near corner, below the horizon | Real height | Height in the image |
|---|---|---|---|---|
| **1**, wardrobe | 2 long, 1 deep, against the left wall, 3 from the corner | 640 px | 200 cm | 800 px |
| **2**, table | 2 by 2, 2 from the left wall and 1 from the right wall | 711 px | 75 cm | 333 px |
| **3**, stool | 1 by 1, 3 from the left wall and 4 from the right wall | 914 px | 45 cm | 257 px |

**The check hidden in the construction:** the wardrobe rises above the horizon because it is taller than your eye. The table and the stool stay below it. If a piece ends up on the wrong side, its height is wrong.

## Tips

- **An object standing on another one keeps the scale of the floor.** For a lamp at the center of the table, find the point on the floor directly below it, then measure from that point.
- **Keep the furniture near the center.** Stay between 600 and 2200 px from the left: beyond that, your eyes would have to turn and the boxes look distorted. Crop at the end.
- **Draw the furniture from the farthest to the closest, one per layer.** Once its faces are filled, the closest piece hides the others.
- **Lock the tile layer and lower its opacity.** You will need it until the end.
- **Flip the view to check your work.** A mistake your eye had stopped noticing often stands out. In Krita, press M. *(The academy's own suggestion.)*

## Common mistakes

| What you see | Likely cause | Fix |
|---|---|---|
| A piece at the back looks giant | You copied the size of a closer piece | Work out its height again from the distance of its own foot |
| A piece floats | Its footprint does not follow the tiles | Redraw its footprint on the floor first |
| A piece seems turned differently from the room | Its edges aim at other points | Go back to V1 and V2 |
| The room looks stretched at the sides | The furniture is too far from the middle | Move it towards the center and crop |

## Exercises

**1. Basic.** Build the room from the step-by-step with its three pieces of furniture.

**2. If you are stuck.** Make only the tiles. Then put up five posts, each 100 cm high, in five places, and work out the height of each one.

**3. By eye.** Add a person 170 cm tall standing in the room, without calculating. Then check with the formula. Also copy the stool next to the corner of the room without making it smaller: say what looks wrong, then correct its size.

**4. Go further.** Draw the same room as seen by someone sitting down: replace 160 with 120 in every calculation. The corner of the room moves to 300 px below the horizon. For the tiles, draw the horizontal line 600 px below the horizon instead of 800, and keep a point every 350 px. The near corners of the furniture move to 480, 533 and 686 px. To check: the heights in the image are still 800, 333 and 257 px.

**5. For your project.** Draw a corner of the place in your idea with at least three pieces of furniture or objects. Turn the boxes into real furniture: doors, drawers, legs. **Keep this image: it is the finished piece for this module.**

## Check it yourself

Take the room from exercise 1, then answer yes or no.

- [ ] The height of each piece follows the formula, within 10 px.
  > Measure the distance from the near corner to the horizon again, then recalculate that height.
- [ ] The tile lines, once extended, pass within 30 px of V1 or V2.
  > Redraw the line that misses, starting from its point on the 800 px line.
- [ ] Each piece covers the right number of tiles.
  > Show the tiles, count again from both walls, then redraw the footprint.
- [ ] Of the three pieces, only the wardrobe rises above the horizon.
  > Recalculate the height of the piece that is on the wrong side.
- [ ] Closer pieces hide the ones behind them.
  > Fill the faces, then change the order of the layers: the closest one goes on top.

Got a "no"? Fix that one piece. There is no grade.

*The 10 px and 30 px limits are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, furnish a new room with three other objects whose dimensions you know, without rereading the lesson. Check it, then compare it with the first one.

## References

- G. A. Storey, *The Theory and Practice of Perspective* (B-06): chapter XXIV for a tiled floor at 45 degrees, XXV to XXVIII for the scale of heights at different distances, LXVI for a room seen at an angle. [Full text](https://www.gutenberg.org/ebooks/20165).
- Dora M. Norton, *Freehand Perspective and Sketching*, 1909 (B-10): chapter XXXIII for the size of a stool placed in a room, XXXIV for the angle of view, to be kept under 60 degrees. [Scanned text](https://archive.org/details/freehandperspec00nortgoog).
- Krita manual (S-04): [mirror view, rulers and guides](https://docs.krita.org/en/reference_manual/main_menu/view_menu.html).
- The height formula, the tiles and the measurements in the table were checked by calculation with a three-dimensional projection.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
