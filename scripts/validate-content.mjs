// Fails the build if content breaks the project's sourcing rules.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../content/prophets.json", import.meta.url), "utf8"));
const errors = [];
const fail = (m) => errors.push(m);

const REF = /^(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?$/;
const ids = new Set();

function checkRef(ref, where) {
  const m = REF.exec(ref);
  if (!m) return fail(`${where}: bad Quran reference "${ref}"`);
  const s = Number(m[1]);
  if (s < 1 || s > 114) fail(`${where}: surah ${s} out of range`);
  if (m[3] && Number(m[3]) <= Number(m[2])) fail(`${where}: bad range "${ref}"`);
}
function checkText(t, where) {
  for (const l of ["en", "ur"]) if (!t || typeof t[l] !== "string" || !t[l].trim()) fail(`${where}: missing ${l} text`);
}
function checkSource(s, where) {
  if (!s || !s.title || !/^https:\/\//.test(s.url || "")) fail(`${where}: source needs a title and an https url`);
}

for (const p of data.prophets) {
  const w = `prophet ${p.id}`;
  if (ids.has(p.id)) fail(`${w}: duplicate id`);
  ids.add(p.id);
  for (const l of ["en", "ur", "ar"]) if (!p.name?.[l]) fail(`${w}: missing ${l} name`);
  checkText(p.summary, `${w} summary`);
  if (!Array.isArray(p.refs) || p.refs.length === 0) fail(`${w}: needs at least one Quran reference`);
  (p.refs || []).forEach((r) => checkRef(r, w));
  for (const n of p.notes || []) {
    checkText(n.text, `${w} note`);
    checkSource(n.source, `${w} note`);
  }
}
if (data.prophets.length !== 25) fail(`expected 25 prophets, found ${data.prophets.length}`);

const grouped = new Set();
for (const g of data.groups) {
  checkText(g.title, `group ${g.id} title`);
  for (const m of g.members) {
    if (!ids.has(m)) fail(`group ${g.id}: unknown prophet ${m}`);
    if (grouped.has(m)) fail(`group ${g.id}: ${m} is in two groups`);
    grouped.add(m);
  }
}
for (const id of ids) if (!grouped.has(id)) fail(`prophet ${id} is not in any group`);

for (const r of data.relations) {
  const w = `relation ${r.from} ${r.type} ${r.to}`;
  if (!ids.has(r.from) || !ids.has(r.to)) fail(`${w}: unknown prophet`);
  if (r.basis === "quran") {
    if (!r.ref) fail(`${w}: Quran-based relation needs a ref`);
    else checkRef(r.ref, w);
  } else if (r.basis === "tradition") {
    checkSource(r.source, w);
  } else fail(`${w}: basis must be "quran" or "tradition"`);
}

if (errors.length) {
  console.error("Content validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Content OK: ${data.prophets.length} prophets, ${data.relations.length} relations.`);
