#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const exists = (p) => fs.existsSync(path.join(root, p));
const files = fs.readdirSync(root, { withFileTypes: true });
const dirs = files.filter((x) => x.isDirectory()).map((x) => x.name);
const readme = exists("README.md") ? fs.readFileSync(path.join(root, "README.md"), "utf8") : "";
const checks = [
  ["README exists", Boolean(readme)],
  ["README has useful length", readme.trim().length >= 500],
  ["License file", ["LICENSE", "LICENSE.md", "LICENSE.txt"].some(exists)],
  ["CI workflow", exists(".github/workflows") && fs.readdirSync(path.join(root, ".github/workflows")).some((x) => /\\.(yml|yaml)$/.test(x))],
  ["Tests directory or test files", dirs.some((x) => /^(test|tests|__tests__)$/i.test(x)) || files.some((x) => x.isFile() && /(^test\\.|\\.test\\.|\\.spec\\.)/.test(x.name))],
  ["Browser entry point or package manifest", ["index.html", "package.json", "Cargo.toml", "pyproject.toml", "go.mod"].some(exists)],
  ["Demo / screenshot evidence", /demo|screenshot|live|play|preview/i.test(readme)],
  ["Privacy / security / limitations", /privacy|security|limitations|threat model|data handling/i.test(readme)],
  ["Quick start / installation", /quick start|getting started|installation|install|usage/i.test(readme)],
];
const score = checks.filter(([, ok]) => ok).length;
console.log(JSON.stringify({
  repository: path.basename(root),
  score,
  outOf: checks.length,
  checks: checks.map(([name, passed]) => ({ name, passed })),
  note: "Automated repository hygiene snapshot only; not a functional, security, accessibility, or deployment certification."
}, null, 2));
process.exitCode = score >= 6 ? 0 : 1;
