import { audit, btn, finish, go, ok, overflow, p, SHOTS, size, txt, wait } from "./browser.mjs";

const G = "[role=group][aria-label^=Sc]", U = "/fr/lecons/value-plan/";
const out = () => p.$eval(G, (e) => e.querySelector("output").textContent.replace(/\u00a0/g, " "));
const turn = async (zone) => { await p.click(`${G} [data-turn="${zone}"]`); await wait(60); };
const tap = async (label) => { await (await btn(label)).click(); await wait(); };
const press = (label) => p.evaluate((t) => [...document.querySelectorAll("label")].find((l) => l.textContent === t).querySelector("input").click(), label);
const shot = async (name) => (await p.$(G)).screenshot({ path: SHOTS + name });

await size({ width: 1280, height: 1000 });
await go(U);
ok("4 figures", await p.$$eval("picture img", (a) => a.length === 4 && a.every((i) => i.complete && i.naturalWidth > 0)));
await tap("Vérifier");
ok("départ : maison perdue", (await out()) === "3 masses. La maison se détache sur 34 % de son contour. Elle se confond avec : colline, terrain, arbres.", await out());
await shot("vp-a.png");

// Click the house in the picture itself.
const at = await p.$eval(`${G} [data-zone="4"]`, (e) => { e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height * 0.7)]; });
await p.mouse.click(...at);
await wait();
ok("résultat caché après un changement", (await out()) === "");
await tap("Vérifier");
ok("maison claire", (await out()).includes("66 %") && (await out()).endsWith("ciel, chemin."), await out());
await turn(0);
await tap("Vérifier");
ok("version B", (await out()).startsWith("2 masses. La maison se détache sur 95 %") && (await out()).includes("Elle se lit, mais reste unie à : chemin."), await out());
await tap("Garder");
await tap("Garder");
ok("doublon refusé", (await txt("[data-notice]")).includes("déjà gardée") && (await p.$$("[data-kept]")).length === 1);

await press("3 valeurs");
await wait();
for (let i = 0; i < 6; i++) { await turn(i % 3); await tap("Garder"); }
ok("six versions au plus", (await p.$$("[data-kept]")).length === 6 && (await txt("[data-notice]")).includes("six versions"), await txt("[data-notice]"));
await shot("vp-b.png");
await audit("fr");
await p.evaluate(() => {
  const old = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function (...a) { window.__sheet = this.toDataURL(); return old.apply(this, a); };
  HTMLAnchorElement.prototype.click = function () { window.__file = this.download; };
});
await tap("Enregistrer la planche");
await wait(800);
ok("planche PNG", (await p.evaluate(() => window.__file)) === "creativeverse-value-plan.png");
const sheet = await p.evaluate(() => window.__sheet);
const { writeFileSync } = await import("node:fs");
writeFileSync(`${SHOTS}vp-sheet.png`, Buffer.from(sheet.split(",")[1], "base64"));

await p.click("[data-kept] button");
await wait();
ok("reprendre", (await p.$$eval(`${G} [data-turn]`, (a) => a.map((b) => b.textContent.split(" : ")[1]).join())) === "foncé,foncé,foncé,foncé,clair,clair");
await p.evaluate(() => document.querySelectorAll("[data-kept] button")[1].click());
await wait();
ok("retirer", (await p.$$("[data-kept]")).length === 5);
await press("2 valeurs");
await wait();
ok("deux valeurs : plus de gris moyen", !(await p.$$eval(`${G} [data-turn]`, (a) => a.some((b) => b.textContent.includes("moyen")))));
await p.focus(`${G} [data-turn="5"]`);
await p.keyboard.press("Space");
await wait();
ok("clavier", (await p.$eval(`${G} [data-turn="5"]`, (e) => e.textContent)).endsWith("foncé"));

await go("/en/lessons/value-plan/");
await tap("Check");
ok("anglais", (await p.$eval("[role=group][aria-label^=Scene] output", (e) => e.textContent)) === "3 masses. The house stands out along 34% of its edge. It merges with: hill, ground, trees.");
await audit("en");
await size({ width: 375, height: 750 });
await go(U);
await tap("Garder");
await overflow("375");
await audit("mobile");
await shot("vp-m.png");
await size({ width: 320, height: 700 });
await go(U);
await overflow("320");
await finish();
