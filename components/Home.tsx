"use client";
import { useEffect, useState } from "react";
import { N, TL, PR, RULES, ROAD, T, type Lang } from "@/lib/data";

const byId = Object.fromEntries(N.map((n) => [n.id, n]));
const pos = N.map((_, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / N.length;
  return { x: 50 + 37 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
});

export default function Home() {
  const [L, setL] = useState<Lang>("en");
  const [sel, setSel] = useState("quran");
  const t = T[L];
  const n = byId[sel];

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "ur") setL("ur");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ur" ? "rtl" : "ltr";
    document.title = L === "ur" ? "اسلام کا نقشہ | Islam Map" : "Islam Map | اسلام کا نقشہ";
    try {
      localStorage.setItem("lang", L);
    } catch {}
  }, [L]);

  const p = PR[L];
  const arrow = <span className="arrow">→</span>;
  const row = (lab: string, arr: string[], last: boolean) => (
    <div className="row" key={lab}>
      <div className="lab">{lab}</div>
      {arr.map((x, i) => (
        <span key={i} style={{ display: "contents" }}>
          {i > 0 && arrow}
          <span className={"p" + (last && i === arr.length - 1 ? " star" : "")}>{x}</span>
        </span>
      ))}
    </div>
  );

  return (
    <>
      <header className="top">
        <div className="wrap">
          <div className="brand">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" opacity=".5" />
            </svg>
            <span>{t.brand}</span>
          </div>
          <div className="lang" role="group" aria-label="Language">
            <button aria-pressed={L === "en"} onClick={() => setL("en")}>English</button>
            <button aria-pressed={L === "ur"} onClick={() => setL("ur")}>اردو</button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div className="bism" dir="rtl" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
          <h1>{t.title}</h1>
          <p>{t.sub}</p>
          <span className="badge">{t.wip}</span>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.mapH}</h2>
          <p className="lead">{t.mapP}</p>
          <div className="hubbox">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {N.map((m, i) => (
                <line key={"s" + m.id} className="spoke" x1="50" y1="50" x2={pos[i].x} y2={pos[i].y} />
              ))}
              {N.flatMap((m, i) =>
                m.l.map((k) => {
                  const j = N.findIndex((q) => q.id === k);
                  if (j <= i) return null;
                  const on = (m.id === sel && n.l.includes(k)) || (k === sel && n.l.includes(m.id));
                  return (
                    <line key={m.id + k} className={on ? "on" : ""} x1={pos[i].x} y1={pos[i].y} x2={pos[j].x} y2={pos[j].y} />
                  );
                })
              )}
            </svg>
            <div className="center">{t.center}</div>
            {N.map((m, i) => (
              <button
                key={m.id}
                aria-pressed={m.id === sel}
                className={"node" + (m.id === sel ? " sel" : n.l.includes(m.id) ? " rel" : "")}
                style={{ left: pos[i].x + "%", top: pos[i].y + "%" }}
                onClick={() => setSel(m.id)}
              >
                {m[L]}
              </button>
            ))}
          </div>
          <div className="panel" aria-live="polite">
            <div>
              <h3>{n[L]}</h3>
              <p>{n.d[L]}</p>
              <span className="status">{t.open}: {L === "en" ? "overview only" : "صرف تعارف"}</span>
            </div>
            <div>
              <div className="k">{t.you}</div>
              <ul>{n.f[L].map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="k" style={{ marginTop: 16 }}>{t.links}</div>
              <div className="chips">
                {n.l.map((k) => (
                  <button key={k} className="chip" onClick={() => setSel(k)}>{byId[k][L]}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.tlH}</h2>
          <p className="lead">{t.tlP}</p>
          <div className="tl" tabIndex={0}>
            {TL.map((e, i) => (
              <div className="ev" key={i}><b>{e.y[L]}</b><span>{e.t[L]}</span></div>
            ))}
          </div>
          <p className="note">{t.tlNote}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.prH}</h2>
          <p className="lead">{t.prP}</p>
          <div className="tree">
            {row(p.lc, p.ic, false)}
            {row(p.a, p.ia, true)}
            {row(p.lb, p.ib, false)}
          </div>
          <p className="note">{t.prNote}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.rulH}</h2>
          <p className="lead">{t.rulP}</p>
          <div className="grid">
            {RULES[L].map((r) => (
              <div className="card" key={r[0]}><div className="n">{r[0]}</div><h3>{r[1]}</h3><p>{r[2]}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.roadH}</h2>
          <p className="lead">{t.roadP}</p>
          <div className="grid">
            {ROAD[L].map((r) => (
              <div className="card" key={r[0]}><div className="n">{r[0]}</div><h3>{r[1]}</h3><span className="status">{r[2]}</span></div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap"><span>{t.foot}</span></div>
      </footer>
    </>
  );
}
