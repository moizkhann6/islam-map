"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { prophetById, prophetData, quranUrl, U } from "@/lib/prophets";

export default function ProphetDetail({ id }: { id: string }) {
  const { L } = useLang();
  const u = U[L];
  const p = prophetById[id];
  const rels = prophetData.relations.filter((r) => r.from === id || r.to === id);

  return (
    <div className="wrap page">
      <Link href="/prophets" className="back">{u.back}</Link>
      <h1 className="ph1">{p.name[L]}</h1>
      <div className="par big" lang="ar" dir="rtl">{p.name.ar}</div>
      <span className="badge">{u.draft}</span>

      <p className="summary">{p.summary[L]}</p>

      <h2 className="h2s">{u.inQuran}</h2>
      <div className="chips">
        {p.refs.map((r) => (
          <a key={r} className="chip" href={quranUrl(r)} target="_blank" rel="noopener noreferrer" title={u.readVerse}>
            {r}
          </a>
        ))}
      </div>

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
                  <a className="src" href={r.source.url} target="_blank" rel="noopener noreferrer">
                    {u.source}: {r.source.title}
                  </a>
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
                <a className="src" href={n.source.url} target="_blank" rel="noopener noreferrer">
                  {u.source}: {n.source.title}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
