import { audit, btn, finish, go, ok, overflow, p, SHOTS, size, slide, txt, wait } from "./browser.mjs";

const U = "/fr/lecons/value-scale/",
  out = () => txt("[role=group] output");
const set = async (v) => {
  await slide("[role=group] input[type=range]", v);
  await wait(60);
};
const shot = async (n) => (await p.$("[role=group][aria-label*=chelle]")).screenshot({ path: n });
await size({ width: 1280, height: 900 });
await go("/fr/");
const order = await p.$$eval("main a[href*=lecons]", (a) => a.map((x) => x.getAttribute("href").split("/")[3]));
ok("ordre", order.indexOf("value-scale") > order.indexOf("objects-in-space") && order.indexOf("value-scale") < order.indexOf("shade-a-color"), order);
await go(U);
ok("3 figures", await p.$$eval("picture img", (a) => a.length === 3 && a.every((i) => i.complete && i.naturalWidth > 0)));
ok("5 critères", (await p.$$("fieldset")).length === 7);
ok("nombres cachés", (await out()) === "" && (await p.$$("[data-result]")).length === 0);
await shot(SHOTS + "val-a.png");
await (await btn("Vérifier")).click();
await wait();
ok("bilan de départ", (await out()).startsWith("0 case juste sur 7. Corrigez d’abord la case 5"), await out());
await shot(SHOTS + "val-b.png");
await p.focus("[role=group] input[type=range]");
await p.keyboard.press("ArrowRight");
await wait();
ok("masqué après un réglage", (await out()) === "" && (await p.$$("[data-result]")).length === 0);
await p.focus("[data-box='5'] input");
await p.keyboard.press("ArrowRight");
await wait();
ok("clavier: case 6", (await p.$eval("[role=group] label:has(input[type=range])", (e) => e.textContent)).startsWith("Case 6"));
const T = [0, 12, 25, 38, 50, 62, 75, 88, 100];
for (let i = 2; i <= 8; i++) {
  await (await p.$(`[data-box='${i}']`)).click();
  await wait(60);
  await set(T[i - 1] + (i === 3 ? 6 : i % 2 ? 5 : -5));
}
await (await btn("Vérifier")).click();
await wait();
ok("6 sur 7", (await out()).startsWith("6 cases justes sur 7. Corrigez d’abord la case 3"), await out());
ok("trop claire de 6", (await txt("[data-result='3']")).includes("Trop claire de 6"));
await (await p.$("[data-box='3']")).click();
await set(25);
await (await btn("Vérifier")).click();
await wait();
ok("tout juste", (await out()).startsWith("7 cases justes sur 7, mais les cases 1 et 2 sont trop proches : 7 points"), await out());
for (let i = 2; i <= 8; i++) {
  await (await p.$(`[data-box='${i}']`)).click();
  await wait(60);
  await set(T[i - 1]);
}
await (await btn("Vérifier")).click();
await wait();
ok("sauts réguliers", (await out()).startsWith("7 cases justes sur 7, sauts réguliers"), await out());
await p.evaluate(() => [...document.querySelectorAll("[role=group] fieldset input")][2].click());
await wait();
ok("fond noir", (await p.$eval("[data-ground]", (e) => e.dataset.ground)) === "black");
await shot(SHOTS + "val-c.png");
await audit("fr");
await (await btn("Nouvel essai")).click();
await wait();
ok("nouvel essai masqué", (await out()) === "");
await (await btn("Vérifier")).click();
await wait();
ok("nouvel essai: 0 juste", (await out()).startsWith("0 case"), await out());
await go("/en/lessons/value-scale/");
await (await btn("Check")).click();
await wait();
ok("anglais", (await out()).startsWith("0 of 7 boxes right. Correct box 5 first"), await out());
await audit("en");
await size({ width: 375, height: 750 });
await go(U);
await (await btn("Vérifier")).click();
await wait();
await overflow("375");
await audit("mobile");
ok("figures étroites", (await p.$$eval("picture img", (a) => a.filter((i) => i.currentSrc.includes("narrow")).length)) === 3);
await shot(SHOTS + "val-d.png");
const im = await p.$$("picture img");
for (let i = 0; i < im.length; i++) {
  await im[i].evaluate((e) => e.scrollIntoView());
  await im[i].screenshot({ path: `${SHOTS}vn-${i}.png` });
}
await size({ width: 320, height: 700 });
await go(U);
await overflow("320");
await finish();
