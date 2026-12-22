// Shared by every journey: one headless Firefox page and a few checks printed as "ok" or "FAIL".
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";

const BASE = process.env.E2E_BASE ?? "http://127.0.0.1:4173";
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
/** Screenshots go here, outside Git. */
export const SHOTS = new URL("../test-results/", import.meta.url).pathname.replaceAll("%20", " ");
mkdirSync(SHOTS, { recursive: true });

export const b = await puppeteer.launch({
  browser: "firefox", executablePath: process.env.FIREFOX_PATH ?? "/usr/bin/firefox", headless: true, defaultViewport: null,
});
export const p = await b.newPage();
const errs = [];
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
// These two errors come from the test driver, not from the page.
p.on("pageerror", (e) => /Permission denied to access property "(length|__bidi_args)"/.test(String(e)) || errs.push(String(e)));

let bad = 0;
export const ok = (name, passed, detail = "") => {
  if (!passed) bad++;
  console.log(passed ? "ok  " : "FAIL", name, passed ? "" : detail);
};
export const wait = (ms = 150) => new Promise((r) => setTimeout(r, ms));
export const size = async (v) => {
  // Firefox does not know this command: the size itself is applied.
  try { await p.setViewport(v); } catch (e) { if (!String(e).includes("setScreenOrientationOverride")) throw e; }
  let w;
  for (let i = 0; i < 20; i++) { w = await p.evaluate(() => innerWidth); if (w === v.width) break; await wait(100); }
  ok(`width ${v.width}`, w === v.width, w);
};
export const go = async (path) => {
  const url = BASE + path;
  await p.evaluate((u) => { window.__old = 1; setTimeout(() => { location.href = u; }, 0); }, url).catch(() => {});
  for (let i = 0; ; i++) {
    await wait(100);
    try { if (await p.evaluate((u) => !window.__old && location.href === u && document.readyState === "complete", url)) break; } catch { /* page changing */ }
    if (i === 100) throw Error(`navigation ${path}`);
  }
  await wait(350);
};
export const txt = (selector = "main") => p.$eval(selector, (e) => e.textContent.replace(/\u00a0/g, " "));
export const btn = async (label) =>
  (await p.evaluateHandle((t) => [...document.querySelectorAll("button")].find((x) => x.textContent.includes(t)), label)).asElement();
/** Moves a slider the way React expects. */
export const slide = async (selector, value) => {
  await p.$eval(selector, (e, v) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(e, v);
    e.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
  await wait(60);
};
export const audit = async (name) => {
  await p.evaluate(axe);
  const found = await p.evaluate(async () => (await window.axe.run()).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 110)).join(" || ")}`));
  ok(`axe ${name}`, found.length === 0, found.join("\n   "));
};
export const overflow = async (name) => {
  const extra = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(`no overflow ${name}`, extra <= 0, extra);
};
export const answer = async (values) => {
  const sets = await p.$$("fieldset");
  for (let i = 0; i < values.length; i++) await (await sets[i].$$("input"))[values[i] ? 0 : 1].click();
  await wait();
};
/** Order of the lessons on the path page. */
export const lessonOrder = async () => {
  await go("/fr/");
  return p.$$eval("main a[href*=lecons]", (a) => a.map((x) => x.getAttribute("href").split("/")[3]));
};
export const finish = async () => {
  ok("no console error", errs.length === 0, errs.join("\n").slice(0, 900));
  await b.close();
  process.exitCode = bad ? 1 : 0;
};
