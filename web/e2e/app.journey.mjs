import { writeFileSync } from "node:fs";
import { answer, audit, btn, finish, go, ok, overflow, p, SHOTS, size, txt, wait } from "./browser.mjs";

await size({ width: 1280, height: 900 });
await go("/");
ok("choix de langue", (await p.$$("main a")).length === 2);
await audit("/");
await go("/fr/");
ok("lang fr", (await p.$eval("html", (e) => e.lang)) === "fr");
await audit("/fr");
await p.$eval("[data-handle=v1]", (e) => e.focus());
for (let i = 0; i < 40; i++) await p.keyboard.press("ArrowDown");
await wait();
ok("clavier: dessous visible", (await txt("output")).includes("dessous."), await txt("output"));
const h = await p.$("[data-handle=v2]"),
  bb = await h.boundingBox();
const x = bb.x + bb.width / 2,
  y = bb.y + bb.height - 24 * (bb.width / 48);
const y0 = await h.evaluate((e) => e.getAttribute("transform"));
await p.mouse.move(x, y);
await p.mouse.down();
await p.mouse.move(x - 60, y - 150, { steps: 6 });
await p.mouse.up();
await wait();
ok("souris: poignée déplacée", (await h.evaluate((e) => e.getAttribute("transform"))) !== y0, y0);
await p.click("main a.btn");
await p.waitForFunction(() => location.pathname.includes("two-point-box"));
await wait(400);
ok("leçon ouverte", (await txt("h1")).startsWith("Construire une boîte"));
ok("figures chargées", await p.$$eval("picture img", (a) => a.length === 2 && a.every((i) => i.complete && i.naturalWidth > 0)));
await audit("leçon boîte");
const save = () => btn("Enregistrer mon évaluation");
ok("enregistrer bloqué au départ", await (await save()).evaluate((e) => e.disabled));
await answer([1, 1, 1, 0, 1]);
ok(
  "correction affichée",
  (await txt("fieldset + p, li:nth-child(4) p.text-correct"),
  (await txt()).includes("Contrôlez les huit lignes : A et B vers V1 et V2, C et D vers V2, E et F vers V1.")),
);
await (await save()).click();
await wait();
ok("1 point à corriger", (await txt("[role=status]")).includes("1 point à corriger"), await txt("[role=status]"));
await (await btn("Refaire")).click();
await wait();
await answer([1, 1, 1, 1, 1]);
await (await save()).click();
await wait();
ok("attente de confirmation", (await txt("[role=status]")).includes("Pour confirmer"), await txt("[role=status]"));
await go("/fr/lecons/two-point-box/");
ok("persiste après rechargement", (await txt()).includes("Exercice fait") && (await txt()).includes("Pour confirmer"));
await p.evaluate(() => {
  const k = "creativeverse.progress.v1",
    d = JSON.parse(localStorage[k]);
  for (const c of d.lessons["two-point-box"].checks) c.at = new Date(Date.parse(c.at) - 4 * 864e5).toISOString();
  localStorage[k] = JSON.stringify(d);
});
await go("/en/lessons/two-point-box/");
ok("lang en", (await p.$eval("html", (e) => e.lang)) === "en");
ok("progression gardée en anglais", (await txt()).includes("Time for your second check"));
await answer([1, 1, 1, 1, 1]);
await (await btn("Save my check")).click();
await wait();
ok("compétence confirmée", (await txt("[role=status]")).includes("confirmed"), await txt("[role=status]"));
await p.click("header a[hreflang=fr]");
await p.waitForFunction(() => location.pathname === "/fr/lecons/two-point-box/");
await wait(300);
ok("retour en français, même leçon", (await p.$eval("html", (e) => e.lang)) === "fr");
await go("/fr/");
ok("niveau sur l'accueil", (await txt()).includes("Auto-évaluée"));
await go("/fr/lecons/shade-a-color/");
ok("prérequis signalés", (await txt()).includes("Décrire une couleur (en préparation)") && !!(await p.$("main a[href*=light-and-shadow]")), "");
await audit("leçon couleur");
await go("/fr/progression/");
await audit("progression");
const before = await p.evaluate(() => localStorage["creativeverse.progress.v1"]);
writeFileSync(SHOTS + "bad.json", '{"a":1}');
writeFileSync(SHOTS + "good.json", before);
const inp = await p.$("input[type=file]");
await inp.uploadFile(SHOTS + "bad.json");
await wait(300);
ok(
  "fichier invalide refusé",
  (await txt()).includes("Rien n’a été modifié") && (await p.evaluate(() => localStorage["creativeverse.progress.v1"])) === before,
);
p.on("dialog", (x) => x.accept());
await (await btn("Effacer ma progression")).click();
await wait(300);
ok(
  "effacement",
  await p.evaluate(() => localStorage["creativeverse.progress.v1"] === undefined || localStorage["creativeverse.progress.v1"] === null),
);
await inp.uploadFile(SHOTS + "good.json");
await wait(300);
ok("import restaure tout", (await p.evaluate(() => localStorage["creativeverse.progress.v1"])) === before);
await size({ width: 375, height: 750 });
for (const u of ["/", "/fr/", "/fr/lecons/two-point-box/", "/en/lessons/shade-a-color/", "/fr/progression/"]) {
  await go(u);
  await overflow(u);
}
await go("/fr/lecons/two-point-box/");
ok("figure étroite sur téléphone", await p.$eval("picture img", (i) => i.currentSrc.includes("narrow")));
await p.screenshot({ path: SHOTS + "mobile.png", fullPage: true });
await size({ width: 1280, height: 900 });
await go("/fr/lecons/two-point-box/");
await p.screenshot({ path: SHOTS + "desk.png", fullPage: true });
await finish();
