"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { prophetById, prophetData, quranUrl, neighbours, U } from "@/lib/prophets";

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

export default function ProphetDetail({ id, verses = {} }: { id: string; verses?: Verses }) {
  const { L } = useLang();
  const u = U[L];
  const p = prophetById[id];
  const rels = prophetData.relations.filter((r) => r.from === id || r.to === id);
  const rich = p.rich;
  const { prev, next } = neighbours(id);
  const translator = Object.values(verses).flat().find((v) => v.tn)?.tn;

  return (
    <div className="wrap page">
      <Link href="/prophets" className="back">{u.back}</Link>
      <h1 className="ph1">{p.name[L]}</h1>
      <div className="par big" lang="ar" dir="rtl">{p.name.ar}</div>
      <span className="badge">{u.draft}</span>

      <p className="summary">{p.summary[L]}</p>

      {rich?.place && (
        <p className="place"><strong>{u.place}:</strong> {rich.place.text[L]} <RefChips refs={rich.place.refs} title={u.readVerse} /></p>
      )}

      {rich ? (
        <>
          <h2 className="h2s">{u.story}</h2>
          <p className="note">{u.storyNote}</p>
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
