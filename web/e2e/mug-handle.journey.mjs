import { audit, finish, go, ok, overflow, p, SHOTS, size, slide, txt, wait } from "./browser.mjs";

await size({ width: 1280, height: 900 });
await go("/fr/");
const order = await p.$$eval("main a[href*=lecons]", (a) => a.map((x) => x.getAttribute("href").split("/")[3]));
ok(
  "ordre des leçons",
  order.indexOf("assemble-volumes") === order.indexOf("cylinder-ellipses") + 1 && order.indexOf("cylinder-ellipses") > order.indexOf("two-point-box"),
  order,
);
await go("/fr/lecons/assemble-volumes/");
ok("3 figures", await p.$$eval("picture img", (a) => a.length === 3 && a.every((i) => i.complete && i.naturalWidth > 0)));
ok("6 critères", (await p.$$("fieldset")).length === 6);
const out = () => txt("figure output");
ok("départ: côté", (await out()).startsWith("L’anse est sur le côté"), await out());
await p.focus("input[type=range]");
for (let i = 0; i < 10; i++) await p.keyboard.press("ArrowLeft");
await wait();
ok("clavier: devant", (await out()).startsWith("L’anse est devant"), await out());
await p.keyboard.press("End");
await wait();
ok("derrière", (await out()).startsWith("L’anse est derrière"));
for (const [n, v] of [
  ["a", 50],
  ["b", 0],
  ["c", -60],
  ["d", 110],
]) {
  await slide("input[type=range]", v);
  await wait();
  await (await p.$("figure svg")).screenshot({ path: `${SHOTS}mug-${n}.png` });
}
await audit("anse");
await go("/en/lessons/assemble-volumes/");
ok("anglais", (await out()).startsWith("The handle is at the side"));
await audit("anglais");
await size({ width: 375, height: 750 });
await go("/fr/lecons/assemble-volumes/");
await overflow("375");
await audit("mobile");
ok("figures étroites", (await p.$$eval("picture img", (a) => a.filter((i) => i.currentSrc.includes("narrow")).length)) === 3);
await size({ width: 320, height: 700 });
await go("/fr/lecons/assemble-volumes/");
await overflow("320");
await finish();
