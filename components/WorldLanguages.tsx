"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { prophetById, prophetData, quranUrl, U, type Source } from "@/lib/prophets";
import { mapData, worldData, type WorldGeo, type LangItem } from "@/lib/mapdata";

type Lng = "en" | "ur";

const T: Record<Lng, Record<string, string>> = {
  en: {
    title: "The world in each age, and its languages",
    lead: "Prophets were sent to people in a real world, with many peoples and many languages. Pick an age to see the world at that time: the great powers, the writing, and the languages we know of. Then read what the Quran and hadith say about languages, and how the message of Muhammad ﷺ was meant to reach everyone.",
    ageLbl: "Age",
    prophetsHere: "Prophets of this age",
    noDates: "Prophets with no stated age",
    makkah: "Makkah, for orientation",
    entries: "Around the world at this time",
    source: "Source",
    mapLabel: "World map for the chosen age",
    langTitle: "Languages and the message",
    readVerse: "Read on Quran.com",
    gradeLbl: "Grade",
    b_quran: "Quran",
    b_hadith: "Hadith",
    b_scholars: "Scholars' view",
    b_tradition: "Tradition",
    b_research: "Research",
    datingLbl: "How this age is dated",
    agePos: "The Islamic sources",
    worldPos: "History and archaeology",
    selected: "Selected",
  },
  ur: {
    title: "ہر دور کی دنیا اور اس کی زبانیں",
    lead: "انبیاء ایک حقیقی دنیا میں بھیجے گئے جہاں بہت سی قومیں اور بہت سی زبانیں تھیں۔ کوئی زمانہ چنیں تو اس وقت کی دنیا نظر آئے گی: بڑی طاقتیں، تحریر اور وہ زبانیں جو ہمیں معلوم ہیں۔ پھر پڑھیں کہ قرآن اور حدیث زبانوں کے بارے میں کیا کہتے ہیں، اور محمد ﷺ کا پیغام سب تک کیسے پہنچنا تھا۔",
    ageLbl: "زمانہ",
    prophetsHere: "اس زمانے کے انبیاء",
    noDates: "جن انبیاء کا زمانہ بیان نہیں",
    makkah: "مکہ، رہنمائی کے لیے",
    entries: "اس وقت دنیا میں",
    source: "ماخذ",
    mapLabel: "چنے ہوئے زمانے کا دنیا کا نقشہ",
    langTitle: "زبانیں اور پیغام",
    readVerse: "Quran.com پر پڑھیں",
    gradeLbl: "درجہ",
    b_quran: "قرآن",
    b_hadith: "حدیث",
    b_scholars: "علماء کی رائے",
    b_tradition: "روایت",
    b_research: "تحقیق",
    datingLbl: "اس زمانے کی تاریخ کیسے طے ہوتی ہے",
    agePos: "اسلامی ماخذ",
    worldPos: "تاریخ اور آثارِ قدیمہ",
    selected: "منتخب",
  },
};

function RefChips({ refs, title }: { refs: string[]; title: string }) {
  return (
    <span className="chips inline">
      {refs.map((r) => (
        <a key={r} className="chip" href={quranUrl(r)} target="_blank" rel="noopener noreferrer" title={title}>
          {r}
        </a>
      ))}
    </span>
  );
}

function SourceLink({ s, label }: { s: Source; label: string }) {
  return (
    <a className="src" href={s.url} target="_blank" rel="noopener noreferrer">
      {label}: {s.title}
    </a>
  );
}

const basisClass = (b: LangItem["basis"]) => (b === "quran" ? "quran" : b === "hadith" ? "grade" : b === "research" ? "kind" : "tradition");

export default function WorldLanguages({ geo }: { geo: WorldGeo }) {
  const { L } = useLang();
  const t = T[L];
  const u = U[L];
  const [snapId, setSnapId] = useState(worldData.snapshots[0].id);
  const [sel, setSel] = useState<string | null>(null);
  const [k, setK] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width || geo.W;
      setK(Math.max(1, geo.W / w));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [geo.W]);

  const snap = worldData.snapshots.find((s) => s.id === snapId)!;
  const era = mapData.eras.find((e) => e.id === snap.era)!;
  const here = Object.entries(mapData.prophets)
    .filter(([, m]) => m.era === snap.era)
    .map(([id]) => id);
  const undated = Object.entries(mapData.prophets)
    .filter(([, m]) => m.era === "e0" || m.era === "e2")
    .map(([id]) => id);
  const r = 10 * k;
  const fs = 12 * k;

  const choose = (id: string) => {
    setSnapId(id);
    setSel(null);
  };

  return (
    <section className="pmap world" id="world" aria-labelledby="world-h">
      <h2 id="world-h">{t.title}</h2>
      <p className="muted pm-principle">{t.lead}</p>
      <p className="pm-era" style={{ maxWidth: 760 }}>{worldData.notes.honesty[L]}</p>

      <div className="pm-row" role="group" aria-label={t.ageLbl}>
        <span className="pm-lbl">{t.ageLbl}</span>
        {worldData.snapshots.map((s) => (
          <button key={s.id} className="pm-btn small" aria-pressed={snapId === s.id} onClick={() => choose(s.id)}>
            {s.year[L]}
          </button>
        ))}
      </div>

      <div className="pm-era" aria-live="polite">
        <h3>{snap.title[L]} <span className="muted">· {snap.year[L]}</span></h3>
        <p>{snap.intro[L]}</p>
        <p><strong>{t.agePos}:</strong> {era.title[L]}. {era.note[L]}</p>
        <p className="chips inline">
          <strong>{t.prophetsHere}:</strong>{" "}
          {here.map((id) => (
            <Link key={id} className="chip" href={`/prophets/${id}`}>{prophetById[id].name[L]}</Link>
          ))}
        </p>
        {era.refs.length > 0 && <p><RefChips refs={era.refs} title={u.readVerse} /></p>}
        {snap.dating && (
          <p>
            <strong>{t.worldPos}:</strong> {snap.dating.text[L]}{" "}
            {snap.dating.sources.map((s) => <SourceLink key={s.url} s={s} label={t.source} />)}
          </p>
        )}
      </div>

      <div className="pm-mapwrap" ref={wrap} dir="ltr">
        <svg viewBox={`0 0 ${geo.W} ${geo.H}`} role="group" aria-label={t.mapLabel}>
          <rect className="pm-sea" x="0" y="0" width={geo.W} height={geo.H} />
          <path className="pm-land" d={geo.land} />
          <g aria-label={t.makkah}>
            <path
              d={`M${geo.makkah[0]} ${geo.makkah[1] - 9 * k} l${2.6 * k} ${6.4 * k} l${6.6 * k} .3 l-${5.2 * k} ${4.2 * k} l${1.9 * k} ${6.4 * k} l-${5.9 * k} -${3.8 * k} l-${5.9 * k} ${3.8 * k} l${1.9 * k} -${6.4 * k} l-${5.2 * k} -${4.2 * k} l${6.6 * k} -.3z`}
              fill="var(--gold)"
              stroke="var(--bg)"
              strokeWidth={1.2 * k}
            />
          </g>
          {snap.entries.map((e, i) => {
            const [x, y] = geo.pts[e.id];
            const on = sel === e.id;
            return (
              <g
                key={e.id}
                className={`pm-pin quran${sel && !on ? " dim" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={e.name}
                aria-pressed={on}
                onClick={() => setSel(on ? null : e.id)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setSel(on ? null : e.id);
                  }
                }}
              >
                {on && <circle className="pm-selring" cx={x} cy={y} r={r + 5 * k} strokeWidth={2.5 * k} />}
                <circle className="pm-dot" cx={x} cy={y} r={r} strokeWidth={2.5 * k} />
                <text className="pm-n" x={x} y={y} fontSize={fs} textAnchor="middle" dominantBaseline="central">{i + 1}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="pm-legend">
        <li><span className="lg quran" /> {t.entries}</li>
        <li><span style={{ color: "var(--gold)" }}>★</span> {t.makkah}</li>
      </ul>

      <ol className="pm-pins world-list" aria-label={t.entries}>
        {snap.entries.map((e, i) => (
          <li key={e.id} className={sel === e.id ? "on" : undefined}>
            <button className="pm-link" onClick={() => setSel(sel === e.id ? null : e.id)} aria-pressed={sel === e.id}>
              <span className="pm-pname" dir="ltr">{i + 1}. {e.name}</span>
            </button>
            <p>{e.what[L]}</p>
            <SourceLink s={e.source} label={t.source} />
          </li>
        ))}
      </ol>

      <p className="muted" style={{ marginTop: 14 }}>
        <strong>{t.noDates}:</strong>{" "}
        {undated.map((id) => (
          <Link key={id} className="chip" href={`/prophets/${id}`}>{prophetById[id].name[L]}</Link>
        ))}
      </p>

      <h2 style={{ marginTop: 34 }}>{t.langTitle}</h2>
      {worldData.language.map((sec) => (
        <details key={sec.id} className="pm-table lang-sec" open={sec.id === "count"}>
          <summary>{sec.title[L]}</summary>
          <p className="muted">{sec.intro[L]}</p>
          <ul className="pm-who">
            {sec.items.map((it, i) => (
              <li key={i}>
                <p>{it.text[L]}</p>
                <div className="pbadges">
                  <span className={`basis ${basisClass(it.basis)}`}>{t["b_" + it.basis]}</span>
                  {it.grade && <span className="basis grade">{t.gradeLbl}: {it.grade}</span>}
                  {it.refs && <RefChips refs={it.refs} title={u.readVerse} />}
                </div>
                {it.source && <div><SourceLink s={it.source} label={t.source} /></div>}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
