import { expect, it } from "vitest";
import { HORIZON, INITIAL, OTHER, PERSON, VIEW, figures, heightOf, moveTo, tilePoints } from "@/lib/floor-scale";

it("cuts every person at eye height, wherever they stand", () => {
  for (const eye of [60, 120, 160, 220]) for (const foot of [180, OTHER.foot, 333, 460]) {
    const share = (foot - HORIZON) / heightOf(foot, eye);
    expect(share).toBeCloseTo(eye / PERSON, 9);
  }
});
it("matches a pinhole projection", () => {
  const focal = 320, eye = 160;
  for (const depth of [200, 350, 900]) {
    const foot = HORIZON + (focal * eye) / depth, head = HORIZON + (focal * (eye - PERSON)) / depth;
    expect(foot - head).toBeCloseTo(heightOf(foot, eye), 9);
  }
});
it("gives the numbers of the lesson formula", () => {
  // 1094 px below the horizon, 170 cm tall, eye at 160 cm.
  expect(figures(INITIAL)).toEqual({ distance: 1094, height: 1162 });
});
it("keeps the person on the floor", () => {
  expect(moveTo(INITIAL, -500, -500)).toMatchObject({ x: 40, foot: HORIZON + 60 });
  expect(moveTo(INITIAL, 5000, 5000)).toMatchObject({ x: VIEW.width - 40, foot: VIEW.height - 20 });
});
it("draws square tiles of constant size", () => {
  const points = tilePoints(160);
  expect(points).toContain(VIEW.width / 2);
  expect(points[1]! - points[0]!).toBeCloseTo((330 * 70) / 160, 9);
});
