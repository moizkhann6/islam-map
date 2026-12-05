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
  if (p.rich) {
    const r = p.rich;
    if (!Array.isArray(r.basis) || r.basis.length === 0) fail(`${w}: rich content needs basis sources`);
    (r.basis || []).forEach((b) => checkSource(b, `${w} basis`));
    if (!Array.isArray(r.story) || r.story.length === 0) fail(`${w}: rich content needs a story`);
    for (const [i, st] of (r.story || []).entries()) {
      checkText(st.title, `${w} story ${i} title`);
      checkText(st.text, `${w} story ${i}`);
      if (!st.refs?.length) fail(`${w} story ${i}: needs Quran references`);
      (st.refs || []).forEach((x) => checkRef(x, `${w} story ${i}`));
    }
    for (const l of r.lessons || []) {
      checkText(l.text, `${w} lesson`);
      if (!l.refs?.length) fail(`${w} lesson: needs Quran references`);
      (l.refs || []).forEach((x) => checkRef(x, `${w} lesson`));
      checkSource(l.source, `${w} lesson`);
    }
    const SECTIONS = ["sent","accomplished","abilities","duas","teachings","conflicts","companions","life","death","significance"];
    if (r.profile) {
      for (const key of SECTIONS) if (!Array.isArray(r.profile[key])) fail(`${w} profile: missing section ${key}`);
      for (const key of Object.keys(r.profile)) if (!SECTIONS.includes(key)) fail(`${w} profile: unknown section ${key}`);
      for (const key of SECTIONS) for (const [i, it] of (r.profile[key] || []).entries()) {
        const ww = `${w} profile.${key}[${i}]`;
        checkText(it.text, ww);
        if (it.basis === "quran") {
          if (!it.refs?.length) fail(`${ww}: Quran-based item needs refs`);
          (it.refs || []).forEach((x) => checkRef(x, ww));
          if (it.source) checkSource(it.source, ww);
        } else if (["hadith", "scripture", "tradition"].includes(it.basis)) {
          checkSource(it.source, ww);
          if (it.basis === "hadith") checkText(it.grade, `${ww} grade`);
        } else fail(`${ww}: bad basis "${it.basis}"`);
        if (key === "duas" && !["hardship","gratitude","forgiveness","guidance"].includes(it.kind)) fail(`${ww}: dua needs a kind`);
      }
    }
    for (const df of r.differences || []) {
      checkText(df.text, `${w} difference`);
      checkSource(df.source, `${w} difference`);
    }
    for (const n of r.surahs || []) if (!Number.isInteger(n) || n < 1 || n > 114) fail(`${w}: bad surah ${n}`);
    if (r.place) {
      checkText(r.place.text, `${w} place`);
      (r.place.refs || []).forEach((x) => checkRef(x, `${w} place`));
      if (!r.place.refs?.length) fail(`${w} place: needs Quran references`);
    }
  }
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

// ---- map.json: where and when each prophet was sent
{
  const map = JSON.parse(readFileSync(new URL("../content/map.json", import.meta.url), "utf8"));
  const eraIds = new Set();
  for (const e of map.eras) {
    if (eraIds.has(e.id)) fail(`map era ${e.id}: duplicate`);
    eraIds.add(e.id);
    if (!["quran", "mixed", "tradition", "none"].includes(e.basis)) fail(`map era ${e.id}: bad basis`);
    checkText(e.title, `map era ${e.id} title`);
    checkText(e.note, `map era ${e.id} note`);
    (e.refs || []).forEach((r) => checkRef(r, `map era ${e.id}`));
    (e.sources || []).forEach((s) => checkSource(s, `map era ${e.id}`));
  }
  const pinned = new Set();
  const placeIds = new Set();
  for (const pl of map.places) {
    const w = `map place ${pl.id}`;
    if (placeIds.has(pl.id)) fail(`${w}: duplicate`);
    placeIds.add(pl.id);
    checkText(pl.label, `${w} label`);
    if (pl.note) checkText(pl.note, `${w} note`);
    if (!(pl.lat >= 11 && pl.lat <= 39 && pl.lng >= 24 && pl.lng <= 58)) fail(`${w}: outside the map area`);
    if (!["quran", "tradition", "disputed"].includes(pl.certainty)) fail(`${w}: bad certainty`);
    if (!["exact", "area", "region"].includes(pl.precision)) fail(`${w}: bad precision`);
    (pl.refs || []).forEach((r) => checkRef(r, w));
    (pl.sources || []).forEach((s) => checkSource(s, w));
    if (pl.certainty !== "quran" && !(pl.sources || []).length) fail(`${w}: tradition or disputed places need a source`);
    if (pl.certainty !== "quran" && pl.precision !== "exact" && !pl.note) fail(`${w}: approximate places need a note saying why`);
    if (!pl.who?.length) fail(`${w}: nobody is placed here`);
    for (const x of pl.who || []) {
      const ww = `${w} / ${x.prophet}`;
      if (!ids.has(x.prophet)) fail(`${ww}: unknown prophet`);
      pinned.add(x.prophet);
      checkText(x.note, `${ww} note`);
      if (!["mission", "home", "event", "burial"].includes(x.kind)) fail(`${ww}: bad kind`);
      (x.refs || []).forEach((r) => checkRef(r, ww));
      if (x.basis === "quran") {
        if (!x.refs?.length) fail(`${ww}: Quran-based entry needs refs`);
      } else if (["tradition", "scripture"].includes(x.basis)) {
        checkSource(x.source, ww);
      } else fail(`${ww}: bad basis`);
    }
  }
  for (const id of ids) {
    const m = map.prophets[id];
    if (!m) { fail(`map: prophet ${id} has no entry`); continue; }
    const w = `map prophet ${id}`;
    if (!eraIds.has(m.era)) fail(`${w}: unknown era ${m.era}`);
    if (!["quran", "tradition"].includes(m.eraBasis)) fail(`${w}: bad eraBasis`);
    checkText(m.people, `${w} people`);
    (m.peopleRefs || []).forEach((r) => checkRef(r, w));
    if (m.peopleBasis === "quran" && !m.peopleRefs?.length) fail(`${w}: Quran-based people need refs`);
    if (m.peopleBasis === "tradition") checkSource(m.peopleSource, w);
    if (!pinned.has(id)) checkText(m.noPlace, `${w} noPlace`);
  }
  (map.principle?.refs || []).forEach((r) => checkRef(r, "map principle"));
  checkSource(map.principle?.source, "map principle");
}

// ---- world.json: world snapshots and languages
{
  const w = JSON.parse(readFileSync(new URL("../content/world.json", import.meta.url), "utf8"));
  const eraIds = new Set(JSON.parse(readFileSync(new URL("../content/map.json", import.meta.url), "utf8")).eras.map((e) => e.id));
  const entryIds = new Set();
  for (const s of w.snapshots) {
    const sw = `world snapshot ${s.id}`;
    if (!eraIds.has(s.era)) fail(`${sw}: unknown era ${s.era}`);
    checkText(s.year, `${sw} year`);
    checkText(s.title, `${sw} title`);
    checkText(s.intro, `${sw} intro`);
    if (s.dating) {
      checkText(s.dating.text, `${sw} dating`);
      if (!s.dating.sources?.length) fail(`${sw}: dating needs a source`);
      s.dating.sources.forEach((x) => checkSource(x, `${sw} dating`));
    }
    if (!s.entries?.length) fail(`${sw}: no entries`);
    for (const e of s.entries) {
      const ew = `${sw} / ${e.id}`;
      if (entryIds.has(e.id)) fail(`${ew}: duplicate id`);
      entryIds.add(e.id);
      if (!e.name) fail(`${ew}: needs a name`);
      if (!(e.lat >= -60 && e.lat <= 75 && e.lng >= -180 && e.lng <= 180)) fail(`${ew}: bad coordinates`);
      checkText(e.what, `${ew} what`);
      checkSource(e.source, ew);
    }
  }
  for (const sec of w.language) {
    const sw = `world language ${sec.id}`;
    checkText(sec.title, `${sw} title`);
    checkText(sec.intro, `${sw} intro`);
    for (const [i, it] of sec.items.entries()) {
      const iw = `${sw} #${i + 1}`;
      checkText(it.text, iw);
      if (!["quran", "hadith", "scholars", "tradition", "research"].includes(it.basis)) fail(`${iw}: bad basis`);
      (it.refs || []).forEach((r) => checkRef(r, iw));
      if (it.basis === "quran" && !it.refs?.length) fail(`${iw}: Quran-based item needs refs`);
      if (it.basis !== "quran") checkSource(it.source, iw);
      if (it.basis === "hadith" && !it.grade) fail(`${iw}: hadith needs a grade`);
    }
  }
  checkText(w.notes?.honesty, "world honesty note");
  checkText(w.makkah?.label, "world makkah label");
}

if (errors.length) {
  console.error("Content validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Content OK: ${data.prophets.length} prophets, ${data.relations.length} relations.`);
