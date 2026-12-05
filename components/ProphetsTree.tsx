"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { prophetData, prophetById, U } from "@/lib/prophets";

export default function ProphetsTree({ map }: { map?: React.ReactNode }) {
  const { L } = useLang();
  const u = U[L];
  const { groups, relations } = prophetData;

  return (
    <div className="wrap page">
      <h1 className="ph1">{u.title}</h1>
      <p className="lead">{u.intro}</p>
      <span className="badge">{u.draft}</span>

      {map}

      {groups.map((g) => (
        <section className="pgroup" key={g.id}>
          <h2>{g.title[L]}</h2>
          {g.note[L] && <p className="note">{g.note[L]}</p>}
          <div className="pgrid">
            {g.members.map((id) => {
              const p = prophetById[id];
              return (
                <Link href={`/prophets/${id}`} className="pcard" key={id}>
                  <span className="pname">{p.name[L]}</span>
                  <span className="par" lang="ar" dir="rtl">{p.name.ar}</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <section className="pgroup">
        <h2>{u.families}</h2>
        <p className="note">{u.familiesNote}</p>
        <ul className="rels">
          {relations.map((r, i) => (
            <li key={i}>
              <Link href={`/prophets/${r.from}`}>{prophetById[r.from].name[L]}</Link>{" "}
              {u[r.type]}{" "}
              <Link href={`/prophets/${r.to}`}>{prophetById[r.to].name[L]}</Link>
              <span className={"basis " + r.basis}>
                {r.basis === "quran" ? `${u.quran} ${r.ref}` : u.tradition}
              </span>
            </li>
          ))}
        </ul>
        <p className="note">{u.sourcesNote}</p>
      </section>
    </div>
  );
}
