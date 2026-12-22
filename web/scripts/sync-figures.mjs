// Copy lesson figures from content/ to public/figures/<lesson id>/.
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const web = path.resolve(import.meta.dirname, "..");
const content = path.join(web, "..", "content");
const target = path.join(web, "public", "figures");

await rm(target, { recursive: true, force: true }); // generated folder, ignored by Git
let count = 0;
for (const file of await readdir(content, { recursive: true })) {
  if (!file.endsWith(".svg")) continue;
  const dir = path.join(target, path.basename(path.dirname(file)));
  await mkdir(dir, { recursive: true });
  await cp(path.join(content, file), path.join(dir, path.basename(file)));
  count++;
}
console.log(`${count} figures copied`);
