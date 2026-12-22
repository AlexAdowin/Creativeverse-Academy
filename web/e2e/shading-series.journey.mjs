import { audit, finish, go, ok, overflow, p, SHOTS, size, txt, wait } from "./browser.mjs";

await size({ width: 1280, height: 900 });
await go("/fr/lecons/shade-a-color/");
const F = (l, n) => `input[aria-label="${l} du ton ${n}"]`;
const row = (n) => txt(`[data-tone="${n}"] p`);
const sum = () => txt("[role=group] output");
const type = async (sel, v) => {
  await p.focus(sel);
  await p.$eval(sel, (e) => e.select());
  await p.keyboard.press("Backspace");
  if (v) await p.keyboard.type(v);
  await wait(80);
};
ok("exemple B signalé", (await sum()) === "4 tons à corriger.", await sum());
ok("message S", (await row(2)) === "S est trop bas de 18 : le ton devient gris. Remettez S à 70.", await row(2));
for (const n of [2, 3, 4, 5]) await type(F("S", n), "70");
ok("série corrigée au clavier", (await sum()).startsWith("T, S et V respectent"), await sum());
await audit("outil, série juste");
ok(
  "les deux bandes sont identiques",
  await p.evaluate(() => {
    const s = [...document.querySelectorAll("[role=group] [aria-hidden=true].flex")].map((x) =>
      [...x.children].map((c) => c.style.background).join(),
    );
    return s.length === 2 && s[0] === s[1];
  }),
);
await type(F("S", 3), "62");
ok("écart de 8 refusé", (await sum()) === "1 ton à corriger.");
await p.click("[role=group] input[type=checkbox]");
await wait();
ok("admis à l'œil", (await sum()).startsWith("T, S et V"));
await type(F("T", 4), "25");
ok("teinte signalée", (await row(4)).startsWith("T s’écarte de 10. Remettez T à 15"), await row(4));
await type(F("T", 4), "15");
await type(F("V", 2), "95");
ok("ton pas plus foncé", (await row(2)).includes("celui du ton 1"), await row(2));
await type(F("V", 2), "");
ok("nombre manquant", (await sum()) === "Il manque des nombres." && (await p.$eval(F("V", 2), (e) => e.getAttribute("aria-invalid"))) === "true");
await audit("outil, erreur");
await type(F("V", 2), "72");
await p.$eval('input[aria-label="Couleur du ton 1"]', (e) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, "#3366cc");
  e.dispatchEvent(new Event("input", { bubbles: true }));
});
await wait();
ok("choix par la couleur", (await p.$eval(F("T", 1), (e) => e.value)) === "220" && (await p.$eval(F("S", 1), (e) => e.value)) === "75");
ok("aucune réponse cochée à la place de l'apprenant", (await p.$$eval("fieldset input:checked", (a) => a.length)) === 0);
await go("/en/lessons/shade-a-color/");
ok("anglais", (await sum()) === "4 tones to fix." && (await row(2)).startsWith("S is 18 too low"), await row(2));
await (await p.$("[role=group][aria-label]")).screenshot({ path: SHOTS + "tool-desk.png" });
await size({ width: 375, height: 750 });
await go("/fr/lecons/shade-a-color/");
await overflow("375");
await audit("mobile");
await (await p.$("[role=group][aria-label]")).screenshot({ path: SHOTS + "tool-mobile.png" });
await size({ width: 320, height: 700 });
await go("/fr/lecons/shade-a-color/");
await overflow("320");
await finish();
