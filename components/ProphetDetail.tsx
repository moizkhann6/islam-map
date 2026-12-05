"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { prophetById, prophetData, quranUrl, neighbours, U, SECTIONS, type Item } from "@/lib/prophets";

type V = { key: string; ar: string; tr?: string; tn?: string };
type Verses = Record<string, V[]>;

function VerseBlock({ refs, verses, label }: { refs: string[]; verses: Verses; label: string }) {
  const shown = refs.filter((r) => verses[r]);
  if (!shown.length) return null;
  return (
    <>
      {shown.map((r) => (
        <figure className="verse" key={r}>
          {verses[r].map((v) => (
            <div key={v.key}>
              <div className="vtext" lang="ar" dir="rtl">
                {v.ar} <span className="vno">({v.key})</span>
              </div>
              {v.tr && <p className="vtr" lang="ur" dir="rtl">{v.tr}</p>}
            </div>
          ))}
          <figcaption>
            <a href={quranUrl(r)} target="_blank" rel="noopener noreferrer">{r} · {label}</a>
          </figcaption>
        </figure>
      ))}
    </>
  );
}

function RefChips({ refs, title }: { refs: string[]; title: string }) {
  return (
    <span className="chips inline">
      {refs.map((r) => (
        <a key={r} className="chip" href={quranUrl(r)} target="_blank" rel="noopener noreferrer" title={title}>{r}</a>
      ))}
    </span>
  );
}

function ProfileItem({ it, verses, L, open }: { it: Item; verses: Verses; L: "en" | "ur"; open: boolean }) {
  const u = U[L];
  return (
    <li className={"pitem " + it.basis}>
      <div className="pbadges">
        <span className={"basis " + (it.basis === "quran" ? "quran" : "tradition")}>{u["b_" + it.basis]}</span>
        {it.kind && <span className="basis kind">{u["k_" + it.kind]}</span>}
        {it.grade && <span className="basis grade">{u.grade}: {it.grade[L]}</span>}
      </div>
      <p>{it.text[L]}</p>
      {it.refs && <RefChips refs={it.refs} title={u.readVerse} />}
      {it.source && (
        <a className="src" href={it.source.url} target="_blank" rel="noopener noreferrer">{u.source}: {it.source.title}</a>
      )}
      {it.refs && it.refs.some((r) => verses[r]) && (
        <details open={open}>
          <summary>{u.openVerses}</summary>
          <VerseBlock refs={it.refs} verses={verses} label={u.readVerse} />
        </details>
      )}
    </li>
  );
}

export default function ProphetDetail({ id, verses = {} }: { id: string; verses?: Verses }) {
  const { L } = useLang();
  const u = U[L];
  const p = prophetById[id];
  const rels = prophetData.relations.filter((r) => r.from === id || r.to === id);
  const rich = p.rich;
  const { prev, next } = neighbours(id);
  const [mode, setMode] = useState<"timeline" | "paragraphs">("timeline");
  const translator = Object.values(verses).flat().find((v) => v.tn)?.tn;

  return (
    <div className="wrap page">
      <Link href="/prophets" className="back">{u.back}</Link>
      <h1 className="ph1">{p.name[L]}</h1>
      <div className="par big" lang="ar" dir="rtl">{p.name.ar}</div>
      <span className="badge">{u.draft}</span>

      <p className="summary">{p.summary[L]}</p>

      {rich?.place && (
        <p className="place"><strong>{u.place}:</strong> {rich.place.text[L]} <RefChips refs={rich.place.refs} title={u.readVerse} />{" "}<Link className="openlink" href={`/prophets#map:${id}`}>{L === "en" ? "See where and when on the map" : "نقشے پر کہاں اور کب دیکھیں"}</Link></p>
      )}

      {rich ? (
        <>
          <div className="storyhead">
            <h2 className="h2s">{u.story}</h2>
            <div className="lang modes" role="group" aria-label="Reading mode">
              <button aria-pressed={mode === "timeline"} onClick={() => setMode("timeline")}>{u.modeTimeline}</button>
              <button aria-pressed={mode === "paragraphs"} onClick={() => setMode("paragraphs")}>{u.modeParagraphs}</button>
            </div>
          </div>
          <p className="note">{u.storyNote}</p>
          {mode === "timeline" ? (
            <ol className="story">
              {rich.story.map((st, i) => (
                <li key={i}>
                  <h3>{st.title[L]}</h3>
                  <p>{st.text[L]}</p>
                  <RefChips refs={st.refs} title={u.readVerse} />
                  {st.refs.some((r) => verses[r]) && (
                    <details>
                      <summary>{u.openVerses}</summary>
                      <VerseBlock refs={st.refs} verses={verses} label={u.readVerse} />
                    </details>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <div className="prose">
              {rich.story.map((st, i) => (
                <p key={i}>{st.text[L]}</p>
              ))}
              <details>
                <summary>{u.openVerses}</summary>
                <VerseBlock refs={[...new Set(rich.story.flatMap((x) => x.refs))]} verses={verses} label={u.readVerse} />
              </details>
            </div>
          )}

          {rich.profile && (
            <>
              <h2 className="h2s bigh">{u.profileTitle}</h2>
              <p className="note">{u.profileNote}</p>
              <nav className="chips secnav" aria-label="Sections">
                {SECTIONS.map((k) => (
                  <a key={k} className="chip" href={`#sec-${k}`}>{u["sec_" + k]}</a>
                ))}
              </nav>
              {SECTIONS.map((k) => (
                <section key={k} id={`sec-${k}`} className="psec">
                  <h3 className="h3s">{u["sec_" + k]}</h3>
                  {rich.profile![k].length === 0 ? (
                    <p className="note">{u.notStated}</p>
                  ) : (
                    <ul className="plist">
                      {rich.profile![k].map((it, i) => (
                        <ProfileItem key={i} it={it} verses={verses} L={L} open={k === "duas"} />
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </>
          )}

          {rich.lessons.length > 0 && (
            <>
              <h2 className="h2s">{u.lessons}</h2>
              <p className="note">{u.lessonsNote}</p>
              <ul className="rels">
                {rich.lessons.map((l, i) => (
                  <li key={i}>
                    {l.text[L]} <RefChips refs={l.refs} title={u.readVerse} />
                    <a className="src" href={l.source.url} target="_blank" rel="noopener noreferrer">{u.source}: {l.source.title}</a>
                  </li>
                ))}
              </ul>
            </>
          )}

          {rich.differences.length > 0 && (
            <>
              <h2 className="h2s">{u.differ}</h2>
              <ul className="rels">
                {rich.differences.map((df, i) => (
                  <li key={i} className="differ">
                    {df.text[L]}
                    <a className="src" href={df.source.url} target="_blank" rel="noopener noreferrer">{u.source}: {df.source.title}</a>
                  </li>
                ))}
              </ul>
            </>
          )}

          {rich.surahs && (
            <>
              <h2 className="h2s">{u.readIt}</h2>
              <div className="chips">
                {rich.surahs.map((n) => (
                  <a key={n} className="chip" href={`https://quran.com/${n}`} target="_blank" rel="noopener noreferrer">{u.surah} {n}</a>
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <h2 className="h2s">{u.inQuran}</h2>
          <div className="chips">
            {p.refs.map((r) => (
              <a key={r} className="chip" href={quranUrl(r)} target="_blank" rel="noopener noreferrer" title={u.readVerse}>{r}</a>
            ))}
          </div>
          {Object.keys(verses).length > 0 && (
            <>
              <h2 className="h2s">{u.verses}</h2>
              <VerseBlock refs={p.refs} verses={verses} label={u.readVerse} />
            </>
          )}
        </>
      )}

      {Object.keys(verses).length > 0 && (
        <p className="note">
          {u.verseCredit}
          {translator && ` ${u.translator}: ${translator}.`}
        </p>
      )}

      {rels.length > 0 && (
        <>
          <h2 className="h2s">{u.relations}</h2>
          <ul className="rels">
            {rels.map((r, i) => (
              <li key={i}>
                <Link href={`/prophets/${r.from}`}>{prophetById[r.from].name[L]}</Link>{" "}
                {u[r.type]}{" "}
                <Link href={`/prophets/${r.to}`}>{prophetById[r.to].name[L]}</Link>
                <span className={"basis " + r.basis}>
                  {r.basis === "quran" ? `${u.quran} ${r.ref}` : u.tradition}
                </span>
                {r.source && (
                  <a className="src" href={r.source.url} target="_blank" rel="noopener noreferrer">{u.source}: {r.source.title}</a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {p.notes.length > 0 && (
        <>
          <h2 className="h2s">{u.notes}</h2>
          <ul className="rels">
            {p.notes.map((n, i) => (
              <li key={i}>
                {n.text[L]}
                <span className="basis tradition">{u.tradition}</span>
                <a className="src" href={n.source.url} target="_blank" rel="noopener noreferrer">{u.source}: {n.source.title}</a>
              </li>
            ))}
          </ul>
        </>
      )}

      {rich && (
        <p className="note basisline">
          {u.basis}:{" "}
          {rich.basis.map((b, i) => (
            <span key={b.url}>{i > 0 && " · "}<a href={b.url} target="_blank" rel="noopener noreferrer">{b.title}</a></span>
          ))}
        </p>
      )}

      <nav className="pn" aria-label="Prophets">
        {prev ? <Link href={`/prophets/${prev}`}>← {u.prev}: {prophetById[prev].name[L]}</Link> : <span />}
        {next ? <Link href={`/prophets/${next}`}>{u.next}: {prophetById[next].name[L]} →</Link> : <span />}
      </nav>
    </div>
  );
}
