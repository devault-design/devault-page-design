#!/usr/bin/env node
/**
 * Check that the devault-page-design skill is whole, and compile its checks.
 *
 *   node scripts/check.mjs checks   rewrite data/checks.json from the modules' Checks tables
 *   node scripts/check.mjs check    entry, manifest, links, anchors, catalogues and checks agree
 *
 * Every module ends in a table of checks (id, what to verify, how to tell, the
 * fix, whether a machine can decide it). `checks` gathers them into
 * data/checks.json; `check` fails when that file has fallen behind the modules
 * or two modules claim one id.
 *
 * The catalogues in data/catalogues/ are listed in manifest.json with the
 * collection each holds and how many entries it must have; `check` parses
 * every one and fails on a wrong count, an entry with no id, or an id used twice.
 *
 * Needs Node.js 18 or later and nothing else.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL_NAME = "devault-page-design";
const SKILL = path.join(REPO, "plugins", SKILL_NAME, "skills", SKILL_NAME);
const MANIFEST_FILE = path.join(SKILL, "manifest.json");
const CHECKS_FILE = path.join(SKILL, "data", "checks.json");

const DESCRIPTION_LIMIT = 1024;
const COMPATIBILITY_LIMIT = 500;
const SKIPPED_FOLDERS = new Set([".git", "node_modules"]);

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Every file under `root`, as sorted forward-slash paths. Links are never followed. */
function walk(root) {
  const found = [];
  const pending = [""];
  while (pending.length > 0) {
    const folder = pending.pop() ?? "";
    for (const entry of fs.readdirSync(path.join(root, folder), { withFileTypes: true })) {
      const child = folder ? `${folder}/${entry.name}` : entry.name;
      if (entry.isDirectory() && !SKIPPED_FOLDERS.has(entry.name)) pending.push(child);
      if (entry.isFile()) found.push(child);
    }
  }
  return found.sort((a, b) => a.localeCompare(b, "en"));
}

/** The top-level `key: value` fields of a front matter block; nested maps are skipped. */
function frontMatter(text) {
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return null;
  const fields = {};
  for (const line of text.slice(4, end).split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0 && !line.startsWith(" ")) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return fields;
}

function entryProblems() {
  const file = path.join(SKILL, "SKILL.md");
  if (!fs.existsSync(file)) return ["SKILL.md is missing"];
  const fields = frontMatter(fs.readFileSync(file, "utf8"));
  if (!fields) return ["SKILL.md must open with front matter between --- lines"];
  const problems = [];
  if (fields.name !== SKILL_NAME) problems.push(`SKILL.md: name must be ${SKILL_NAME}`);
  const description = fields.description ?? "";
  if (description.length === 0 || description.length > DESCRIPTION_LIMIT) {
    problems.push(`SKILL.md: description must be 1 to ${DESCRIPTION_LIMIT} characters, it is ${description.length}`);
  }
  const compatibility = fields.compatibility ?? "";
  if (compatibility.length > COMPATIBILITY_LIMIT) {
    problems.push(`SKILL.md: compatibility must be at most ${COMPATIBILITY_LIMIT} characters, it is ${compatibility.length}`);
  }
  return problems;
}

/** The Markdown files of `folder` (a path inside the skill), as paths inside the skill. */
function markdownIn(folder) {
  const at = path.join(SKILL, folder);
  if (!fs.existsSync(at)) return [];
  return walk(at)
    .filter((file) => file.endsWith(".md"))
    .map((file) => `${folder}/${file}`);
}

function manifestProblems() {
  const manifest = readJson(MANIFEST_FILE);
  const problems = [];
  if (manifest.skill !== SKILL_NAME) problems.push(`manifest.json: skill must be ${SKILL_NAME}`);
  const listed = new Set();
  for (const module of manifest.modules) {
    if (listed.has(module.file)) problems.push(`manifest.json lists ${module.file} twice`);
    listed.add(module.file);
    if (!fs.existsSync(path.join(SKILL, module.file))) problems.push(`manifest.json: ${module.file} does not exist`);
  }
  for (const file of markdownIn("modules")) {
    if (!listed.has(file)) problems.push(`${file} is not in manifest.json`);
  }
  return problems;
}

/** The documents the skill checks: the entry, the house rules, the modules and the catalogues' index. */
function ownDocuments() {
  const top = ["SKILL.md", "HOUSE.md"].filter((file) => fs.existsSync(path.join(SKILL, file)));
  return [...top, ...markdownIn("modules"), ...markdownIn("data/catalogues")];
}

/** The targets of the Markdown links in `text` that point at files of the skill or at an anchor. */
function localLinks(text) {
  const targets = [];
  let at = text.indexOf("](");
  while (at !== -1) {
    const close = text.indexOf(")", at);
    if (close === -1) break;
    const target = text.slice(at + 2, close).trim();
    if (target && !target.includes("://") && !target.startsWith("mailto:")) targets.push(target);
    at = text.indexOf("](", close);
  }
  return targets;
}

/** The anchors GitHub gives the headings of a Markdown file. */
const anchorCache = new Map();
function anchorsOf(file) {
  if (anchorCache.has(file)) return anchorCache.get(file);
  const anchors = new Set();
  const used = new Map();
  let fenced = false;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = !fenced && /^#{1,6} (.+)$/.exec(line);
    if (!heading) continue;
    const base = heading[1]
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    anchors.add(count === 0 ? base : `${base}-${count}`);
  }
  anchorCache.set(file, anchors);
  return anchors;
}

function linkProblems() {
  const problems = [];
  for (const file of ownDocuments()) {
    const own = path.join(SKILL, file);
    const folder = path.dirname(own);
    for (const target of new Set(localLinks(fs.readFileSync(own, "utf8")))) {
      const [where, anchor] = target.split("#");
      const resolved = where ? path.resolve(folder, decodeURIComponent(where)) : own;
      if (!resolved.startsWith(`${SKILL}${path.sep}`)) problems.push(`${file}: ${target} points outside the skill`);
      else if (!fs.existsSync(resolved)) problems.push(`${file}: ${target} does not exist`);
      else if (anchor && resolved.endsWith(".md") && !anchorsOf(resolved).has(anchor)) {
        problems.push(`${file}: ${target} names a heading that does not exist`);
      }
    }
  }
  return problems;
}

const CHECK_ID = /^[A-Z][A-Z0-9]*(?:-[A-Za-z0-9]+)*-\d+[a-z]?$/;
const ESCAPED_PIPE = "\u0000";
const COLUMN_NAMES = { "what to verify": "verify", "how to tell": "how", type: "kind" };

/** The cells of one table row. A pipe written as `\|` belongs to its cell. */
function cells(line) {
  return line
    .trim()
    .replaceAll(String.raw`\|`, ESCAPED_PIPE)
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.replaceAll(ESCAPED_PIPE, "|").trim());
}

/** The table lines that hold a module's checks: its Checks section, or the whole file for the checks catalogue itself. */
function checkLines(file) {
  const lines = fs.readFileSync(path.join(SKILL, file), "utf8").split("\n");
  const isTable = (line) => line.trim().startsWith("|");
  if (file === "modules/checks.md") return lines.filter(isTable);
  const start = lines.findIndex((line) => line.startsWith("## Checks"));
  if (start === -1) return [];
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  return (end === -1 ? rest : rest.slice(0, end)).filter(isTable);
}

function columnName(heading) {
  const name = heading.toLowerCase();
  return COLUMN_NAMES[name] ?? name;
}

function checksOf(file) {
  const module = path.basename(file, ".md");
  const found = [];
  let columns = [];
  for (const row of checkLines(file).map(cells)) {
    const id = (row[0] ?? "").replaceAll("`", "");
    if (id.toLowerCase() === "id") columns = row.map(columnName);
    if (CHECK_ID.test(id) && columns.length > 0) {
      const named = columns.map((column, at) => [column, at === 0 ? id : (row[at] ?? "")]);
      found.push({ module, ...Object.fromEntries(named) });
    }
  }
  return found;
}

/** Every check of every module, in the manifest's order. */
function allChecks() {
  return readJson(MANIFEST_FILE)
    .modules.filter((module) => fs.existsSync(path.join(SKILL, module.file)))
    .flatMap((module) => checksOf(module.file));
}

function checksText() {
  return `${JSON.stringify({ checks: allChecks() }, null, 2)}\n`;
}

function writeChecks() {
  fs.mkdirSync(path.dirname(CHECKS_FILE), { recursive: true });
  fs.writeFileSync(CHECKS_FILE, checksText());
  const perModule = new Map();
  for (const check of allChecks()) perModule.set(check.module, (perModule.get(check.module) ?? 0) + 1);
  for (const [module, count] of perModule) console.log(`${module.padEnd(22)} ${String(count).padStart(4)} checks`);
}

function checksProblems() {
  const seen = new Map();
  const problems = [];
  for (const check of allChecks()) {
    const first = seen.get(check.id);
    if (first) problems.push(`check ${check.id} is defined in both ${first} and ${check.module}`);
    seen.set(check.id, check.module);
  }
  const stored = fs.existsSync(CHECKS_FILE) ? fs.readFileSync(CHECKS_FILE, "utf8") : "";
  if (stored !== checksText()) problems.push("data/checks.json is out of date: run `node scripts/check.mjs checks`");
  return problems;
}

/** The entries of one catalogue file, or the reason they could not be read. */
function catalogueEntries(catalogue) {
  const file = path.join(SKILL, catalogue.file);
  if (!fs.existsSync(file)) return `${catalogue.file} does not exist`;
  const text = fs.readFileSync(file, "utf8");
  try {
    if (!catalogue.collection) {
      return text
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .map((line) => JSON.parse(line));
    }
    const entries = JSON.parse(text)[catalogue.collection];
    return Array.isArray(entries) ? entries : `${catalogue.file} has no "${catalogue.collection}" list`;
  } catch (error) {
    return `${catalogue.file} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`;
  }
}

/** Every catalogue the manifest lists parses, holds its stated count, and gives each entry its own id. */
function catalogueProblems() {
  const problems = [];
  for (const catalogue of readJson(MANIFEST_FILE).catalogues ?? []) {
    const entries = catalogueEntries(catalogue);
    if (typeof entries === "string") {
      problems.push(entries);
      continue;
    }
    if (entries.length !== catalogue.count) {
      problems.push(`${catalogue.file}: ${entries.length} entries, manifest.json says ${catalogue.count}`);
    }
    const seen = new Set();
    entries.forEach((entry, at) => {
      const id = entry?.id;
      if (typeof id !== "string" || id.length === 0) problems.push(`${catalogue.file}: entry ${at + 1} has no id`);
      else if (seen.has(id)) problems.push(`${catalogue.file}: id ${id} is used twice`);
      else seen.add(id);
    });
  }
  return problems;
}

function check() {
  const problems = [...entryProblems(), ...manifestProblems(), ...linkProblems(), ...catalogueProblems(), ...checksProblems()];
  if (problems.length > 0) {
    for (const problem of problems) console.error(`  x ${problem}`);
    throw new Error(`${problems.length} problem(s) in the skill`);
  }
  console.log(`${SKILL_NAME} is whole: entry, manifest, links, anchors, catalogues and checks agree.`);
}

const [command] = process.argv.slice(2);
try {
  if (command === "checks") writeChecks();
  else if (command === "check") check();
  else throw new Error("usage: node scripts/check.mjs checks | check");
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
