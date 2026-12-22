import { audit, btn, finish, go, ok, overflow, p, SHOTS, size, slide, txt, wait } from "./browser.mjs";

const U = "/fr/atelier/vary-edges/";
const ready = async () => {
  for (let i = 0; i < 60 && !(await p.$("canvas")); i++) await wait(100);
  await wait(400);
};
const press = (label) => p.evaluate((t) => [...document.querySelectorAll("label")].find((l) => l.textContent === t).querySelector("input").click(), label);
const tap = async (label) => {
  await (await btn(label)).click();
  await wait(120);
};
const gray = (n) => p.click(`button[aria-label^="Gris ${n},"]`);
const range = async (label, v) => {
  await p.evaluate((t) => {
    const input = [...document.querySelectorAll("label")].find((l) => l.textContent.startsWith(t)).querySelector("input");
    input.dataset.now = t;
  }, label);
  await slide(`input[data-now="${label}"]`, v);
};
const top = async () => {
  await p.$eval("canvas", (c) => c.scrollIntoView({ block: "start" }));
  await wait();
};
/** Page position of a point of the drawing. */
const at = (x, y) => p.$eval("canvas", (c, x, y) => {
  const r = c.getBoundingClientRect();
  return [Math.round(r.left + (x * r.width) / 1800), Math.round(r.top + (y * r.height) / 1200)];
}, x, y);
const V = (x, y) => p.$eval("canvas", (c, x, y) => Math.round(c.getContext("2d").getImageData(x, y, 1, 1).data[0] / 2.55), x, y);
const click = async (x, y) => {
  await p.mouse.click(...(await at(x, y)));
  await wait(200);
};
const stroke = async (points) => {
  await p.mouse.move(...(await at(...points[0])));
  await p.mouse.down();
  for (const q of points.slice(1)) await p.mouse.move(...(await at(...q)));
  await p.mouse.up();
  await wait(120);
};
const arc = (cx, cy, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => {
  const t = ((a + ((b - a) * i) / n) * Math.PI) / 180;
  return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
});
const measure = async () => {
  await tap("Mesurer");
  return p.$$eval("[data-check]", (a) => Object.fromEntries(a.map((e) => [e.dataset.check, e.dataset.ok === "true"])));
};
const saved = async () => {
  for (let i = 0; i < 80; i++) {
    if ((await txt()).includes("Enregistré dans ce navigateur")) return true;
    await wait(100);
  }
  return false;
};

await size({ width: 1280, height: 950 });
await go("/fr/lecons/vary-edges/");
const link = await p.$eval("main a[href*=atelier]", (a) => a.getAttribute("href"));
ok("lien depuis la leçon", link === U, link);
await go("/fr/atelier/");
ok("quatre ateliers", (await p.$$("main li h2 a")).length === 4);
await audit("liste");

await go(U);
await ready();
await top();
await p.screenshot({ path: SHOTS + "st-a.png" });
ok("point de départ", (await V(1200, 820)) === 12 && (await V(510, 405)) > 83, await V(1200, 820));
let facts = await measure();
ok("départ : C et D à faire", !facts.lost && !facts.fade && facts.contact && facts.lit && facts.turn, JSON.stringify(facts));

// The steps of the lesson, with the mouse.
await top();
await press("Ombre portée");
await tap("Pot de peinture");
await range("Tolérance", 5);
await gray(3);
await click(1200, 820);
ok("pot", (await V(1200, 820)) === 25 && (await V(700, 858)) === 0, await V(1200, 820));
await press("Boule");
await tap("Pinceau");
await press("Bord doux");
await range("Taille", 60);
await stroke(arc(700, 550, 295, 295, 20, 115));
await stroke(arc(700, 550, 265, 265, 20, 115));
await press("Ombre portée");
await tap("Gomme");
await press("Bord doux");
await range("Taille", 200);
await range("Opacité", 30);
for (let i = 0; i < 6; i++) await stroke(arc(1060, 820, 465, 125, -40, 40));
await p.screenshot({ path: SHOTS + "st-b.png" });
facts = await measure();
ok("étapes de la leçon : tout est atteint", Object.values(facts).every(Boolean), JSON.stringify(facts));
await p.screenshot({ path: SHOTS + "st-c.png", fullPage: true });
await audit("exercice");

// Saved, and still there after a reload.
ok("enregistré", await saved());
const before = await V(1500, 820);
await go(U);
await ready();
ok("retrouvé après rechargement", (await V(1200, 820)) === 25 && (await V(1500, 820)) === before, before);

// Undo, refusals, start over.
await top();
await press("Boule");
await tap("Gomme");
await stroke([[600, 500], [700, 500]]);
ok("calque verrouillé : refus expliqué", (await txt("[data-notice]")).includes("verrouillée") && (await V(650, 500)) > 45);
await press("Visible");
await tap("Pinceau");
await stroke([[600, 500], [700, 500]]);
ok("calque masqué : refus expliqué", (await txt("[data-notice]")).includes("masqué"));
await press("Visible");
await wait();
const v = await V(650, 500);
await range("V du gris", 100);
await stroke([[600, 500], [700, 500]]);
ok("pinceau", (await V(650, 500)) === 100, await V(650, 500));
await tap("Annuler");
ok("annuler", (await V(650, 500)) === v, await V(650, 500));
await tap("Rétablir");
ok("rétablir", (await V(650, 500)) === 100);
await tap("Recommencer");
ok("recommencer", (await V(1200, 820)) === 12);
await tap("Annuler");
ok("recommencer s'annule", (await V(1200, 820)) === 25 && (await V(650, 500)) === 100);

// Keyboard only.
await p.focus("canvas");
await p.keyboard.press("i");
const start = await txt("[data-readout]");
await p.keyboard.press("ArrowRight");
await p.keyboard.press("Space");
await wait();
ok("clavier : pipette", (await txt("[data-notice]")).startsWith("Point (") && start !== (await txt("[data-readout]")), await txt("[data-notice]"));
await tap("Nouveau");
await gray(9);
await p.focus("canvas");
await p.keyboard.press("g");
await p.keyboard.press("Space");
await wait(250);
ok("clavier : pot sur un nouveau calque", (await V(20, 20)) === 100 && (await V(900, 1100)) === 100);
await p.keyboard.down("Control");
await p.keyboard.press("z");
await p.keyboard.up("Control");
await wait(200);
ok("clavier : Ctrl+Z", (await V(20, 20)) === 38, await V(20, 20));

// A finger, then a pen that presses half as hard. These events are simulated.
const act = async (pointerType) => {
  await p.$eval("canvas", (c, pointerType) => {
    const r = c.getBoundingClientRect();
    c.setPointerCapture = () => {};
    const send = (type, x) => c.dispatchEvent(new PointerEvent(type, {
      bubbles: true, pointerId: 1, isPrimary: true, button: 0, buttons: 1, pointerType, pressure: 0.5,
      clientX: r.left + (x * r.width) / 1800, clientY: r.top + (100 * r.height) / 1200,
    }));
    send("pointerdown", 100);
    for (let x = 110; x <= 300; x += 10) send("pointermove", x);
    send("pointerup", 300);
  }, pointerType);
  await wait(200);
};
await tap("Pinceau");
await act("touch");
ok("doigt : pleine opacité", (await V(200, 100)) === 100, await V(200, 100));
await tap("Annuler");
await act("pen");
ok("stylet : la pression règle l'opacité", Math.abs((await V(200, 100)) - 69) <= 1, await V(200, 100));

// Ellipse with numbers, enlarged view, PNG.
await go("/en/studio/light-and-shadow/");
await ready();
await tap("Ellipse");
await press("Line only, no fill");
await p.click('button[aria-label^="Gray 1,"]');
await tap("Draw the ellipse");
ok("ellipse au trait", (await V(400, 550)) < 50 && (await V(700, 550)) === 100, await V(400, 550));
await p.select("select", "200");
await wait(200);
ok("affichage 200 %", (await p.$eval("canvas", (c) => c.getBoundingClientRect().width)) === 3600);
await p.evaluate(() => { HTMLAnchorElement.prototype.click = function () { window.__file = `${this.download} ${this.href.slice(0, 5)}`; }; });
await tap("Save as PNG");
await wait(1500);
ok("PNG", (await p.evaluate(() => window.__file)) === "creativeverse-light-and-shadow.png blob:");
await audit("en");

await size({ width: 375, height: 750 });
await go(U);
await ready();
await overflow("375");
await audit("mobile");
await p.screenshot({ path: SHOTS + "st-m.png", fullPage: true });
await size({ width: 320, height: 700 });
await go(U);
await ready();
await overflow("320");
await finish();
