import { audit, finish, go, ok, overflow, p, SHOTS, size, txt, wait } from "./browser.mjs";

const U = "/fr/lecons/objects-in-space/",
  out = () => txt("figure output"),
  nums = (s) => s.match(/\d+/g).map(Number);
await size({ width: 1280, height: 900 });
await go("/fr/");
const order = await p.$$eval("main a[href*=lecons]", (a) => a.map((x) => x.getAttribute("href").split("/")[3]));
ok("ordre", order.indexOf("objects-in-space") === order.indexOf("assemble-volumes") + 1 && order.includes("assemble-volumes"), order);
await go(U);
ok("2 figures", await p.$$eval("picture img", (a) => a.length === 2 && a.every((i) => i.complete && i.naturalWidth > 0)));
ok("5 critères", (await p.$$("fieldset")).length === 5);
const calc = async (n) => {
  const [d, h, e, r] = nums(await out());
  ok("calcul " + n, h === 170 && r === Math.round((d * 170) / e), await out());
  return [d, e, r];
};
const [d0] = await calc("départ");
await (await p.$("figure svg")).screenshot({ path: SHOTS + "floor-a.png" });
await p.$eval("[data-handle=foot]", (e) => e.focus());
for (let i = 0; i < 5; i++) await p.keyboard.press("ArrowUp");
await wait();
const [d1] = await calc("clavier");
ok("clavier: plus loin", d1 < d0, [d0, d1]);
await p.$eval("[data-handle=foot]", (e) => e.scrollIntoView({ block: "center" }));
await wait();
const bx = await (await p.$("[data-handle=foot]")).boundingBox(),
  cx = Math.round(bx.x + bx.width / 2),
  cy = Math.round(bx.y + bx.height / 2);
await p.mouse.move(cx, cy);
await p.mouse.down();
await p.mouse.move(cx + 64, cy - 32, { steps: 4 });
await p.mouse.move(cx + 92, cy - 432, { steps: 4 });
await p.mouse.up();
await wait();
const [d2] = await calc("souris");
ok("borné sous l'horizon", d2 === 263, d2);
await (await p.$("figure svg")).screenshot({ path: SHOTS + "floor-b.png" });
await p.focus("input[type=range]");
await p.keyboard.press("Home");
await wait();
ok("œil 60", (await calc("œil bas"))[1] === 60);
await p.keyboard.press("End");
await wait();
ok("œil 220", (await calc("œil haut"))[1] === 220);
await (await p.$("figure svg")).screenshot({ path: SHOTS + "floor-c.png" });
await audit("fr");
await go("/en/lessons/objects-in-space/");
ok("anglais", (await out()).endsWith("px tall"), await out());
await audit("en");
await size({ width: 375, height: 750 });
await go(U);
await overflow("375");
await audit("mobile");
ok("figures étroites", (await p.$$eval("picture img", (a) => a.filter((i) => i.currentSrc.includes("narrow")).length)) === 2);
const im = await p.$$("picture img");
for (let i = 0; i < im.length; i++) {
  await im[i].evaluate((e) => e.scrollIntoView());
  await im[i].screenshot({ path: `${SHOTS}narrow-${i}.png` });
}
await size({ width: 320, height: 700 });
await go(U);
await overflow("320");
await finish();
