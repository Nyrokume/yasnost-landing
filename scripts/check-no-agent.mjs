#!/usr/bin/env node
// Guard: the word for the employee-side program in visible text is «клиент», never «агент».
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("../src/", import.meta.url).pathname;
const BAD = /[аА]гент/;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.(ts|tsx)$/.test(name)) out.push(p);
  }
  return out;
}

// Blank out comments (keep newlines so line numbers stay right), leaving strings and JSX text.
function stripComments(src) {
  let out = "", i = 0, q = null;
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (q) {
      out += c;
      if (c === "\\") { out += n ?? ""; i += 2; continue; }
      if (c === q) q = null;
      i++; continue;
    }
    if (c === "/" && n === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && n === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) { if (src[i] === "\n") out += "\n"; i++; }
      i += 2; continue;
    }
    if (c === '"' || c === "'" || c === "`") q = c;
    out += c; i++;
  }
  return out;
}

const hits = [];
for (const f of walk(ROOT)) {
  stripComments(readFileSync(f, "utf8")).split("\n").forEach((line, idx) => {
    if (BAD.test(line)) hits.push(`src/${relative(ROOT, f)}:${idx + 1}: ${line.trim()}`);
  });
}
if (hits.length) {
  console.error("Найдено «агент» в видимых строках (используйте «клиент»):\n" + hits.join("\n"));
  process.exit(1);
}
console.log("check:terminology ok");
