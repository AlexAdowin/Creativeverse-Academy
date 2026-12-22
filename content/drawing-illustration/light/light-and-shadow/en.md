---
id: light-and-shadow
lang: en
title: Separate light and shadow
competency: DRW-10
level: beginner
prerequisites: [DRW-07, DRW-09]
status: ai-reviewed
sources: [S-16, B-03, B-11]
---

# Separate light and shadow

You add gradients everywhere, and the form still looks confused? Before any gradient, you have to decide what is in the light and what is in shadow. In this lesson you will learn to do that on a ball.

## Goals

By the end, you will be able to:

- name the zones of light and shadow on a ball;
- draw the edge of the shadow according to the direction of the light;
- place the shadow the ball makes on the floor;
- keep two clearly separate families of gray.

## What you need

A drawing program with layers, an ellipse tool, a fill tool and rulers in pixels. Krita is free and works well. Reuse your nine grays from the lesson "Set your values". Create an image of **1800 × 1200 px**.

## The key move

**Draw the edge between light and shadow first. Then fill each side with a single gray.**

## Understand it

Light travels in a straight line. With a single lamp, one part of the ball receives it and the other does not.

![Ball resting on a floor, lit from the upper left. A is on the light part, B on the dark part of the ball, C on the shadow on the floor, D on the line between A and B, E below the ball.](fig-1-zones.svg)

| Mark | Name | What it is |
|---|---|---|
| **A** | Light | The part facing the lamp |
| **B** | Form shadow | The part of the ball facing the other way |
| **C** | Cast shadow | The part of the floor that the ball keeps the light from reaching |
| **D** | Terminator | The edge between the light and the form shadow |
| **E** | Contact shadow | The very dark area where the ball touches the floor |

### The terminator depends on the lamp and on the form

On a ball, the terminator is a circle seen at an angle, so you see half of an ellipse. It always crosses the direction of the light at a right angle.

Its curve depends on where the lamp is:

- **lamp on your side**: the edge curves toward the shadow, and the more the lamp faces the ball from where you are, the wider the ellipse;
- **light exactly across your view**: the edge is straight;
- **backlight**, with the lamp behind the ball: the edge curves toward the lamp.

On other forms:

- **cylinder**: a line parallel to its axis;
- **cone**: a line that starts at the tip;
- **box**: it follows the edges, and each face is entirely in the light or in shadow.

### Shadow is not black all over

The floor and the walls send a little light back into the shadow. This is **reflected light**. It is real, but it stays weak: if you paint it too light, the shadow breaks into pieces and the form disappears.

### Try it

Turn the light and watch the terminator and the shadow on the floor.

<!-- interactive: sphere-light -->

## Step by step

![Four steps: the circle and the direction of the light, the ellipse of the terminator, the cast shadow and the contact shadow, then the zones filled with grays.](fig-2-steps.svg)

The lamp is at the upper left. The floor is seen slightly from above. So the light comes slightly from your side. Create four layers, from bottom to top: floor, cast shadow, ball, lines.

1. **The ball and the light.** Draw a circle 600 px wide, centered 700 px from the left and 550 px from the top. Add an arrow from point (280, 230) to point (425, 340), in pixels from the left and top. It aims at the center and goes down at about 37 degrees.
2. **The terminator.** On a new layer, draw an ellipse 160 px wide and 600 px high, with the same center. Rotate it 37 degrees clockwise around its center: its long axis is now at a right angle to the arrow. Merge this layer with the lines layer. Only its half farthest from the lamp is the terminator.
3. **The cast shadow.** On its own layer, draw an ellipse of 930 × 250 px, centered 1060 px from the left and 820 px from the top. Add the contact shadow: an ellipse of 210 × 90 px, centered 700 px from the left and 820 px from the top. The ball hides almost all of the contact shadow.
4. **The grays.** Fill whole shapes, from back to front:
   - the floor layer, with gray 7;
   - the large shadow ellipse with gray 2, then the small one with gray 1;
   - on the ball layer, the whole circle with gray 3;
   - on that same layer, the whole terminator ellipse with gray 8;
   - with the fill tool set to this layer only, the space between the ellipse and the outline, on the lamp side, with gray 8.

   Then hide the lines layer.

| Zone | Floor | Light | Form shadow | Cast shadow | Contact shadow |
|---|---|---|---|---|---|
| **Gray** | 7 | 8 | 3 | 2 | 1 |

*These grays are the academy's own choice.*

The ball already looks round, without any gradient.

## Tips

- **Keep a gap between the two families.** Here, the light uses grays 6 to 9 and the shadow uses grays 1 to 4. Gray 5 stays empty. *(The academy's own choice, for a light object.)*
- **Squint.** You should see two masses, one light and one dark. The form shadow and the cast shadow join up.
- **Use a single lamp for your models.** Several lamps give several shadows that cross each other.
- **The shiny highlight is not the most brightly lit point.** It sits between that point and the visible center of the ball. Add it last, and only if the surface is shiny.

## Common mistakes

![Three balls. A has two clear masses. B has a very light edge inside the shadow. C has a cast shadow separated from the ball.](fig-3-mistakes.svg)

| What you see | Likely cause | Fix |
|---|---|---|
| **B**: the shadow seems to have a hole in it | The reflected light is as light as the light itself | Bring it down to gray 4 at most |
| **C**: the ball floats | The cast shadow does not pass under it | Move the shadow under the ball and add the contact shadow |
| The ball looks cut in two | The terminator is straight although the light does not come exactly across your view | Curve it toward the shadow if the lamp is on your side, toward the lamp if it is behind the ball |
| The light seems to come from two places | The terminator and the cast shadow do not follow the same lamp | Redraw the arrow, then both edges |

## Exercises

**1. Basic.** Build the ball from the step-by-step, with its five grays.

**2. If you are stuck.** In the tool above, keep the light on the left and tick "Show the zones". Take a screenshot. In your program, trace the edges on a new layer, then fill the zones.

**3. By eye.** Put an orange or a matte ball on a table, light it with a single lamp at least one meter (3 ft) away, turn the others off and take a photo. Turn the photo gray. On a layer above it, draw the terminator and the edge of the cast shadow. Fill the zones with three flat grays. You have succeeded if, when you squint, your version and the photo show the same two masses.

**4. Go further.** In the tool, choose another light. Look at the ball, hide the tool, then draw the edges in your program. Then tick "Show the zones" and compare. Do it again with a backlight.

**5. For your project.** Go back to your room corner, or to the object from the lesson on combining simple forms. Choose a distant light, such as sun through a window: the same arrow then works for every object. For each one, decide which faces are in the light and which are in shadow, then fill them with two grays. **Keep this image.**

## Check it yourself

Take the ball from exercise 1, then answer yes or no.

- [ ] The terminator touches the outline at two opposite points.
  > Join these two points: the line should pass through the center. If not, center the ellipse again.
- [ ] The line between these two points is at a right angle to the arrow, within 5 degrees.
  > Duplicate the arrow and rotate the copy 90 degrees: the line should be parallel to it. If not, rotate the ellipse and redraw the edge.
- [ ] The cast shadow passes under the ball and runs away from the lamp.
  > Move it: it should start under the ball, then run away from the lamp.
- [ ] The lightest gray in the shadow is still darker than the darkest gray in the light.
  > Read V with the color picker. Stay at V 38 or less in the shadow and V 62 or more in the light.
- [ ] When you squint, you see one light mass and one dark mass.
  > Bring the shadow grays closer to each other, and move them away from the light ones.

Got a "no"? Fix that one zone. There is no grade.

*The limits of 5 degrees, V 38 and V 62, and the one-meter distance, are the academy's own choice and will be adjusted after the first trials.*

## Second check

In a few days, draw a ball lit from the right, without rereading the lesson. Check it, then compare it with the first one.

## References

- David Briggs, *The Dimensions of Colour* (S-16): [1.3](http://www.huevaluechroma.com/013.php) for squinting; [2.1](http://www.huevaluechroma.com/021.php) for the position of the highlight; [2.2](http://www.huevaluechroma.com/022.php) for the zones and the terminator on different forms; [2.3](http://www.huevaluechroma.com/023.php) for the cast shadow, the contact shadow (*crevice shadow*), reflected light and multiple lamps.
- Harold Speed, *The Practice and Science of Drawing* (B-03), chapter VIII: shadow on a simple form and reflected light. [Full text](https://www.gutenberg.org/ebooks/14264).
- Anson K. Cross, *Free-Hand Drawing*, 1892 (B-11), page 17: form shadow and cast shadow joined in one mass, reflected lights that are too light. [Scanned text](https://archive.org/details/freehanddrawingl00crosiala).
- The measurements in the step-by-step were calculated for a ball seen from far away, 25 degrees above the floor, with a distant lamp on the left, 40 degrees high.

---
*Reviewed by AI against the cited sources, not reviewed by an expert.*
