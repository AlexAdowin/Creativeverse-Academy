import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { List, Nodes, Root, RootContent } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { LANGS, type Lang } from "./i18n";
import { INTERACTIVES, type InteractiveId } from "./interactives";

export const CONTENT_DIR = path.join(process.cwd(), "..", "content");
const DOMAIN = "drawing-illustration";

const text = z.strictObject({ fr: z.string().min(1), en: z.string().min(1) });
const pathSchema = z.strictObject({
  title: text,
  modules: z.array(z.strictObject({ folder: z.string(), title: text, outcome: text })).min(1),
  competencies: z.record(z.string().regex(/^DRW-\d{2}$/), text),
});
const headerSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  lang: z.enum(LANGS),
  title: z.string().min(1),
  competency: z.string().regex(/^DRW-\d{2}$/),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  prerequisites: z.array(z.string().regex(/^DRW-\d{2}$/)),
  status: z.enum(["draft", "ai-reviewed", "published"]),
  sources: z.array(z.string().regex(/^[BS]-\d{2}$/)).min(1),
});

export type Figure = { src: string; width: number; height: number; narrow?: string };
export type Check = { text: string; fix: string };
export type Block =
  | { type: "markdown"; nodes: RootContent[] }
  | { type: "interactive"; id: InteractiveId }
  | { type: "checks"; checks: Check[] };
export type Section = { id: string; title: string; blocks: Block[] };
export type Lesson = z.infer<typeof headerSchema> & {
  module: string;
  intro: RootContent[];
  sections: Section[];
  figures: Record<string, Figure>;
};
export type LearningPath = z.infer<typeof pathSchema>;

export function plainText(node: Nodes): string {
  if ("value" in node) return node.value;
  return "children" in node ? node.children.map((child) => plainText(child)).join("") : "";
}

export const slugify = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function readChecks(list: List, where: string): Check[] {
  return list.children.map((item) => {
    const [question, quote] = item.children;
    if (question?.type !== "paragraph" || quote?.type !== "blockquote") {
      throw new Error(`${where}: each criterion needs a correction ("  > ...")`);
    }
    return { text: plainText(question), fix: plainText(quote) };
  });
}

const DIRECTIVE = /^<!--\s*interactive:\s*([\w-]+)\s*-->$/;

function toBlocks(nodes: RootContent[], where: string): Block[] {
  const blocks: Block[] = [];
  for (const node of nodes) {
    if (node.type === "html") {
      const id = DIRECTIVE.exec(node.value.trim())?.[1];
      const known = INTERACTIVES.find((name) => name === id);
      if (!known) throw new Error(`${where}: unknown interactive: ${node.value}`);
      blocks.push({ type: "interactive", id: known });
    } else if (node.type === "list" && node.children.some((item) => item.checked != null)) {
      blocks.push({ type: "checks", checks: readChecks(node, where) });
    } else {
      const last = blocks.at(-1);
      if (last?.type === "markdown") last.nodes.push(node);
      else blocks.push({ type: "markdown", nodes: [node] });
    }
  }
  return blocks;
}

function readFigure(dir: string, id: string, name: string, where: string): Figure {
  const file = path.join(dir, name);
  if (path.basename(name) !== name || !name.endsWith(".svg") || !existsSync(file)) {
    throw new Error(`${where}: missing figure ${name}`);
  }
  const size = /viewBox="0 0 (\d+) (\d+)"/.exec(readFileSync(file, "utf8"));
  if (!size) throw new Error(`${where}: ${name} has no viewBox`);
  const narrow = name.replace(/\.svg$/, ".narrow.svg");
  return {
    src: `/figures/${id}/${name}`,
    width: Number(size[1]),
    height: Number(size[2]),
    ...(existsSync(path.join(dir, narrow)) && { narrow: `/figures/${id}/${narrow}` }),
  };
}

export function parseLesson(source: string, dir: string, lang: Lang): Lesson {
  const id = path.basename(dir);
  const where = `${id}/${lang}.md`;
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, "\n"));
  if (!match) throw new Error(`${where}: missing header`);
  const parsed = headerSchema.safeParse(parseYaml(match[1]!));
  if (!parsed.success) throw new Error(`${where}: ${z.prettifyError(parsed.error)}`);
  const header = parsed.data;
  if (header.id !== id || header.lang !== lang) throw new Error(`${where}: id or lang does not match the file`);

  const root: Root = unified().use(remarkParse).use(remarkGfm).parse(match[2]!);
  const figures: Record<string, Figure> = {};
  const visit = (node: Nodes) => {
    if (node.type === "html" && !DIRECTIVE.test(node.value.trim())) throw new Error(`${where}: raw HTML is not allowed: ${node.value}`);
    if (node.type === "image") {
      if (!node.alt?.trim()) throw new Error(`${where}: ${node.url} has no alternative text`);
      figures[node.url] = readFigure(dir, id, node.url, where);
    }
    if ("children" in node) node.children.forEach(visit);
  };
  visit(root);

  const intro: RootContent[] = [];
  const raw: { title: string; nodes: RootContent[] }[] = [];
  for (const node of root.children) {
    if (node.type === "thematicBreak") break; // the review notice is shown by the interface
    if (node.type === "heading" && node.depth === 1) continue;
    if (node.type === "heading" && node.depth === 2) raw.push({ title: plainText(node), nodes: [] });
    else (raw.at(-1)?.nodes ?? intro).push(node);
  }
  if (toBlocks(intro, where).some((b) => b.type !== "markdown")) throw new Error(`${where}: only text is allowed before the first section`);
  const sections = raw.map((s) => ({ id: slugify(s.title), title: s.title, blocks: toBlocks(s.nodes, where) }));
  if (new Set(sections.map((s) => s.id)).size !== sections.length) throw new Error(`${where}: duplicate section titles`);
  if (sections.flatMap((s) => s.blocks).filter((b) => b.type === "checks").length !== 1) {
    throw new Error(`${where}: exactly one list of criteria is required`);
  }
  return { ...header, module: path.basename(path.dirname(dir)), intro, sections, figures };
}

export const lessonChecks = (lesson: Lesson): Check[] =>
  lesson.sections.flatMap((s) => s.blocks).flatMap((b) => (b.type === "checks" ? b.checks : []));

/** What must be identical in both languages. */
const shape = (lesson: Lesson) =>
  JSON.stringify({
    competency: lesson.competency, level: lesson.level, prerequisites: lesson.prerequisites,
    status: lesson.status, sources: lesson.sources, figures: Object.keys(lesson.figures),
    sections: lesson.sections.map((s) => s.blocks.map((b) => (b.type === "interactive" ? b.id : b.type))),
    checks: lessonChecks(lesson).length,
  });

export function assertPair(fr: Lesson, en: Lesson) {
  if (shape(fr) !== shape(en)) {
    throw new Error(`${fr.id}: French and English versions differ\nfr ${shape(fr)}\nen ${shape(en)}`);
  }
}

export type Library = { path: LearningPath; lessons: Record<Lang, Lesson>[] };

export function loadLibrary(contentDir = CONTENT_DIR, drafts = false): Library {
  const base = path.join(contentDir, DOMAIN);
  const learningPath = pathSchema.parse(parseYaml(readFileSync(path.join(base, "path.yaml"), "utf8")));
  const modules = learningPath.modules.map((m) => m.folder);
  const lessons: Record<Lang, Lesson>[] = [];
  const directories = (dir: string) =>
    readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);

  for (const name of directories(base)) {
    if (!modules.includes(name)) throw new Error(`${name}: folder is not a module of path.yaml`);
  }
  for (const name of modules) {
    if (!existsSync(path.join(base, name))) continue;
    const inModule: Record<Lang, Lesson>[] = [];
    for (const id of directories(path.join(base, name)).sort()) {
      const dir = path.join(base, name, id);
      const load = (lang: Lang) => {
        const file = path.join(dir, `${lang}.md`);
        if (!existsSync(file)) throw new Error(`${id}: ${lang}.md is missing`);
        return parseLesson(readFileSync(file, "utf8"), dir, lang);
      };
      const pair = { fr: load("fr"), en: load("en") };
      assertPair(pair.fr, pair.en);
      for (const c of [pair.fr.competency, ...pair.fr.prerequisites]) {
        if (!learningPath.competencies[c]) throw new Error(`${id}: ${c} is missing from path.yaml`);
      }
      if (lessons.some((l) => l.fr.id === id)) throw new Error(`${id}: duplicate lesson id`);
      inModule.push(pair);
    }
    // Competencies are numbered in learning order.
    lessons.push(...inModule.sort((a, b) => a.fr.competency.localeCompare(b.fr.competency)));
  }
  return { path: learningPath, lessons: lessons.filter((l) => drafts || l.fr.status !== "draft") };
}

let cached: Library | undefined;
/** A build never contains drafts. `SHOW_DRAFTS=1 npm run dev` shows them locally. */
export function getLibrary(): Library {
  if (process.env.NODE_ENV !== "production") return loadLibrary(CONTENT_DIR, process.env.SHOW_DRAFTS === "1");
  return (cached ??= loadLibrary());
}
