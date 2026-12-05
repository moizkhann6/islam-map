"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { prophetById, prophetData, quranUrl, U, type Source } from "@/lib/prophets";
import { mapData, ERA_ORDER, type Geo, type Place, type Who } from "@/lib/mapdata";

type VB = [number, number, number, number];
type Lng = "en" | "ur";

const T: Record<Lng, Record<string, string>> = {
  en: {
    title: "Where and when",
    lead: "Each prophet was sent to a people, in a place and an age. Pick an age to see who lived then, or pick a prophet to see where he was. Tap a pin for the details and the sources.",
    principle: "What the Quran says: every nation had a messenger (10:47, 16:36), speaking the language of his people (14:4). Muhammad ﷺ was sent to all mankind (34:28). Ibn Kathir adds that each earlier prophet was sent to his own people only. The 25 named here are not all of them: the Quran says there are messengers it has not told us about (4:164, 40:78).",
    ages: "Age",
    allAges: "All ages",
    prophets: "Prophets",
    views: "View",
    all: "Whole region",
    levant: "Levant and Egypt",
    arabia: "Arabia",
    iraq: "Iraq and south-east Turkey",
    legend: "Key",
    lgQuran: "The Quran names the place",
    lgTrad: "Placed by tradition or later sources",
    lgDisp: "Scholars disagree about the place",
    lgArea: "Soft halo: only the area is known",
    datesNote: "No exact dates are known for most prophets. The ages follow the order given by the Quran where it gives one, and tradition otherwise. Each age says which.",
    prompt: "Choose a pin or a prophet to see the details here.",
    sentTo: "Sent to",
    age: "Age",
    onMap: "On the map",
    notPlaced: "Not on the map",
    open: "Open the prophet's page",
    close: "Close",
    mission: "Sent here",
    home: "Lived or stayed here",
    event: "Event here",
    burial: "Resting place (tradition)",
    c_quran: "Place named in the Quran",
    c_tradition: "Location from tradition",
    c_disputed: "Location disputed",
    p_area: "Approximate location",
    p_region: "Only the region is known",
    p_exact: "Specific site",
    ageBasisQuran: "Order stated in the Quran",
    ageBasisTrad: "Order from tradition",
    ageBasisMixed: "Partly stated in the Quran, partly from tradition",
    ageBasisNone: "No order or date stated",
    pins: "places",
    count: "prophets",
    tableTitle: "Who each prophet was sent to",
    tableNote: "Where the Quran does not say, the table says so.",
    mapLabel: "Map of the places linked to the prophets",
    sources: "Sources",
  },
  ur: {
    title: "کہاں اور کب",
    lead: "ہر نبی کسی قوم کی طرف، کسی جگہ اور کسی زمانے میں بھیجا گیا۔ زمانہ چنیں تو معلوم ہوگا اس وقت کون تھے، یا نبی چنیں تو معلوم ہوگا وہ کہاں تھے۔ تفصیل اور ماخذ کے لیے نشان پر ٹیپ کریں۔",
    principle: "قرآن کیا کہتا ہے: ہر قوم میں ایک رسول آیا (10:47، 16:36)، جو اپنی قوم کی زبان میں بولتا تھا (14:4)۔ محمد ﷺ تمام انسانوں کی طرف بھیجے گئے (34:28)۔ ابنِ کثیر کہتے ہیں کہ پہلے ہر نبی صرف اپنی قوم کی طرف بھیجا جاتا تھا۔ یہاں مذکور 25 انبیاء سب نہیں ہیں: قرآن کہتا ہے کچھ رسول ایسے ہیں جن کا ذکر اس نے نہیں کیا (4:164، 40:78)۔",
    ages: "زمانہ",
    allAges: "تمام زمانے",
    prophets: "انبیاء",
    views: "منظر",
    all: "پورا علاقہ",
    levant: "شام اور مصر",
    arabia: "عرب",
    iraq: "عراق اور جنوب مشرقی ترکی",
    legend: "نشانیاں",
    lgQuran: "قرآن جگہ کا نام لیتا ہے",
    lgTrad: "روایت یا بعد کے ماخذ سے مقرر",
    lgDisp: "جگہ کے بارے میں علماء میں اختلاف",
    lgArea: "ہلکا دائرہ: صرف علاقہ معلوم ہے",
    datesNote: "اکثر انبیاء کی ٹھیک تاریخیں معلوم نہیں۔ جہاں قرآن ترتیب بتاتا ہے وہاں اسی کی پیروی کی گئی ہے، ورنہ روایت کی۔ ہر زمانے کے ساتھ لکھا ہے کہ کون سی بنیاد ہے۔",
    prompt: "تفصیل دیکھنے کے لیے کوئی نشان یا نبی چنیں۔",
    sentTo: "کس کی طرف بھیجے گئے",
    age: "زمانہ",
    onMap: "نقشے پر",
    notPlaced: "نقشے پر نہیں",
    open: "نبی کا صفحہ کھولیں",
    close: "بند کریں",
    mission: "یہاں بھیجے گئے",
    home: "یہاں رہے یا ٹھہرے",
    event: "یہاں کا واقعہ",
    burial: "آرام گاہ (روایت)",
    c_quran: "جگہ کا نام قرآن میں ہے",
    c_tradition: "مقام روایت سے",
    c_disputed: "مقام میں اختلاف",
    p_area: "تقریبی مقام",
    p_region: "صرف علاقہ معلوم ہے",
    p_exact: "متعین جگہ",
    ageBasisQuran: "ترتیب قرآن میں مذکور",
    ageBasisTrad: "ترتیب روایت سے",
    ageBasisMixed: "کچھ قرآن میں مذکور، کچھ روایت سے",
    ageBasisNone: "ترتیب یا تاریخ مذکور نہیں",
    pins: "مقامات",
    count: "انبیاء",
    tableTitle: "ہر نبی کس کی طرف بھیجا گیا",
    tableNote: "جہاں قرآن نہیں بتاتا وہاں جدول میں یہی لکھا ہے۔",
    mapLabel: "انبیاء سے وابستہ مقامات کا نقشہ",
    sources: "ماخذ",
  },
};

const PROPHET_ORDER = prophetData.groups.flatMap((g) => g.members);
const eraRank = (id: string) => ERA_ORDER.indexOf(id);
const inEra = (pid: string, era: string) => era === "all" || mapData.prophets[pid].era === era;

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

export default function ProphetsMap({ geo }: { geo: Geo }) {
  const { L } = useLang();
  const t = T[L];
  const u = U[L];
  const whole: VB = [0, 0, geo.W, geo.H];

  const [era, setEra] = useState("all");
  const [prophet, setProphet] = useState<string | null>(null);
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [vb, setVb] = useState<VB>(whole);
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: geo.W, h: geo.H });

  const places = mapData.places;
  const placeById = useMemo(() => Object.fromEntries(places.map((p) => [p.id, p])), [places]);
  const isActive = useCallback(
    (pl: Place, e: string, p: string | null) =>
      pl.who.some((w) => (p ? w.prophet === p : inEra(w.prophet, e))),
    []
  );

  const fit = useCallback(
    (e: string, p: string | null): VB => {
      const pts = places.filter((pl) => isActive(pl, e, p)).map((pl) => geo.pins[pl.id]);
      if (!p && e === "all") return whole;
      if (!pts.length) return whole;
      const xs = pts.map((q) => q[0]);
      const ys = pts.map((q) => q[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const pad = 70;
      let w = Math.max(x1 - x0 + 2 * pad, 380);
      let h = (w * geo.H) / geo.W;
      if (y1 - y0 + 2 * pad > h) {
        h = y1 - y0 + 2 * pad;
        w = (h * geo.W) / geo.H;
      }
      if (w >= geo.W) return whole;
      let x = (x0 + x1) / 2 - w / 2;
      let y = (y0 + y1) / 2 - h / 2;
      x = Math.min(Math.max(x, 0), geo.W - w);
      y = Math.min(Math.max(y, 0), geo.H - h);
      return [x, y, w, h];
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [places, geo, isActive]
  );

  const chooseEra = (e: string) => {
    setEra(e);
    setProphet(null);
    setPlaceId(null);
    setVb(fit(e, null));
  };
  const chooseProphet = useCallback(
    (id: string | null) => {
      if (!id) {
        setProphet(null);
        setVb(fit(era, null));
        return;
      }
      const e = mapData.prophets[id].era;
      setEra(e);
      setProphet(id);
      setPlaceId(null);
      setVb(fit(e, id));
    },
    [era, fit]
  );

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setSize({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const read = () => {
      const m = /^#map:([a-z]+)$/.exec(window.location.hash);
      if (m && mapData.prophets[m[1]]) {
        chooseProphet(m[1]);
        document.getElementById("map")?.scrollIntoView();
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // user units per screen pixel, so pins and text keep a readable size at every zoom and screen width
  const k = 1 / Math.min(size.w / vb[2], size.h / vb[3]);
  const zoomed = vb[2] <= geo.W * 0.5;
  const activeCount = places.filter((pl) => isActive(pl, era, prophet)).length;
  const eraObj = mapData.eras.find((x) => x.id === era);
  const eras = ERA_ORDER.map((id) => mapData.eras.find((x) => x.id === id)!);
  const listed = PROPHET_ORDER.filter((id) => inEra(id, era)).sort(
    (a, b) => eraRank(mapData.prophets[a].era) - eraRank(mapData.prophets[b].era)
  );
  const sel = placeId ? placeById[placeId] : null;
  const pm = prophet ? mapData.prophets[prophet] : null;
  const pinsOf = (id: string) => places.filter((pl) => pl.who.some((w) => w.prophet === id));

  const kindLabel = (k: Who["kind"]) => t[k];

  return (
    <section className="pmap" id="map" aria-labelledby="map-h">
      <h2 id="map-h">{t.title}</h2>
      <p className="lead">{t.lead}</p>
      <p className="note pm-principle">
        {t.principle}{" "}
        <RefChips refs={mapData.principle.refs} title={u.readVerse} />{" "}
        <SourceLink s={mapData.principle.source} label={u.source} />
      </p>

      <div className="pm-row" role="group" aria-label={t.ages}>
        <span className="pm-lbl">{t.ages}</span>
        <button className="pm-btn" aria-pressed={era === "all"} onClick={() => chooseEra("all")}>
          {t.allAges}
        </button>
        {eras.map((e) => (
          <button key={e.id} className="pm-btn" aria-pressed={era === e.id} onClick={() => chooseEra(e.id)}>
            {e.title[L]}
          </button>
        ))}
      </div>

      {eraObj && (
        <div className="pm-era">
          <p>
            <strong>{eraObj.title[L]}</strong>{" "}
            <span className={"basis " + (eraObj.basis === "quran" ? "quran" : "tradition")}>
              {eraObj.basis === "quran" ? t.ageBasisQuran : eraObj.basis === "mixed" ? t.ageBasisMixed : eraObj.basis === "none" ? t.ageBasisNone : t.ageBasisTrad}
            </span>
          </p>
          <p>{eraObj.note[L]}</p>
          {eraObj.refs.length > 0 && <RefChips refs={eraObj.refs} title={u.readVerse} />}
          {eraObj.sources.map((s) => (
            <div key={s.url}><SourceLink s={s} label={u.source} /></div>
          ))}
        </div>
      )}
      {era === "all" && <p className="note">{t.datesNote}</p>}

      <div className="pm-row" role="group" aria-label={t.prophets}>
        <span className="pm-lbl">{t.prophets}</span>
        {listed.map((id) => (
          <button
            key={id}
            className="pm-btn small"
            aria-pressed={prophet === id}
            onClick={() => chooseProphet(prophet === id ? null : id)}
          >
            {prophetById[id].name[L]}
          </button>
        ))}
      </div>

      <div className="pm-row" role="group" aria-label={t.views}>
        <span className="pm-lbl">{t.views}</span>
        {geo.presets.map((p) => (
          <button key={p.id} className="pm-btn small" onClick={() => setVb(p.vb)}>
            {t[p.id]}
          </button>
        ))}
      </div>

      <div className="pm-mapwrap" dir="ltr">
        <svg
          ref={svgRef}
          viewBox={vb.map((n) => Math.round(n * 10) / 10).join(" ")}
          style={{ aspectRatio: `${geo.W} / ${geo.H}` }}
          role="group"
          aria-label={t.mapLabel}
        >
          <rect x={0} y={0} width={geo.W} height={geo.H} className="pm-sea" />
          <path d={geo.land} className="pm-land" vectorEffect="non-scaling-stroke" />
          {geo.labels.map((l) => (
            <text
              key={l.en}
              x={l.x}
              y={l.y}
              textAnchor="middle"
              className={"pm-geo " + l.kind}
              style={{ fontSize: 12 * k }}
            >
              {L === "ur" ? l.ur : l.en}
            </text>
          ))}
          {places.map((pl) => {
            const [x, y] = geo.pins[pl.id];
            const active = isActive(pl, era, prophet);
            const n = pl.who.filter((w) => (prophet ? w.prophet === prophet : inEra(w.prophet, era))).length;
            const selected = placeId === pl.id;
            const show = selected || hover === pl.id || (active && (zoomed || prophet !== null || (era !== "all" && activeCount <= 5)));
            const r = 9 * k;
            const halo = pl.precision === "region" ? 34 : pl.precision === "area" ? 17 : 0;
            const label = `${pl.label[L]}: ${n || pl.who.length} ${t.count}`;
            return (
              <g
                key={pl.id}
                transform={`translate(${x} ${y})`}
                className={"pm-pin " + pl.certainty + (active ? "" : " dim") + (selected ? " sel" : "")}
                role="button"
                tabIndex={0}
                aria-label={label}
                aria-pressed={selected}
                onClick={() => setPlaceId(selected ? null : pl.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPlaceId(selected ? null : pl.id);
                  }
                }}
                onMouseEnter={() => setHover(pl.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(pl.id)}
                onBlur={() => setHover(null)}
              >
                {halo > 0 && <circle r={halo} className="pm-halo" />}
                {selected && <circle r={r * 1.7} className="pm-selring" vectorEffect="non-scaling-stroke" />}
                <circle r={r} className="pm-dot" vectorEffect="non-scaling-stroke" />
                {n > 1 && (
                  <text className="pm-n" y={r * 0.38} textAnchor="middle" style={{ fontSize: r * 1.15 }}>
                    {n}
                  </text>
                )}
                <circle r={Math.max(r * 1.8, 16 * k)} fill="transparent" />
                {show && (
                  <text
                    className="pm-name"
                    x={r + 5 * k}
                    y={4 * k}
                    style={{ fontSize: 13 * k, strokeWidth: 3.5 * k }}
                  >
                    {pl.label[L]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="pm-legend" aria-label={t.legend}>
        <li><span className="lg quran" />{t.lgQuran}</li>
        <li><span className="lg tradition" />{t.lgTrad}</li>
        <li><span className="lg disputed" />{t.lgDisp}</li>
        <li><span className="lg halo" />{t.lgArea}</li>
      </ul>

      <div className="pm-panel" aria-live="polite">
        {sel ? (
          <>
            <div className="pm-phead">
              <h3>{sel.label[L]}</h3>
              <button className="pm-btn small" onClick={() => setPlaceId(null)}>{t.close}</button>
            </div>
            <p className="pbadges">
              <span className={"basis " + (sel.certainty === "quran" ? "quran" : "tradition")}>{t["c_" + sel.certainty]}</span>
              <span className="basis kind">{t["p_" + sel.precision]}</span>
            </p>
            {sel.note && <p className="note">{sel.note[L]}</p>}
            {sel.refs && <RefChips refs={sel.refs} title={u.readVerse} />}
            {sel.sources.map((s) => (
              <div key={s.url}><SourceLink s={s} label={u.source} /></div>
            ))}
            <ul className="pm-who">
              {[...sel.who]
                .sort((a, b) => Number(prophet ? b.prophet === prophet : inEra(b.prophet, era)) - Number(prophet ? a.prophet === prophet : inEra(a.prophet, era)))
                .map((w) => {
                  const on = prophet ? w.prophet === prophet : inEra(w.prophet, era);
                  return (
                    <li key={w.prophet + w.kind} className={on ? "" : "dim"}>
                      <div className="pbadges">
                        <Link href={`/prophets/${w.prophet}`} className="pm-pname">{prophetById[w.prophet].name[L]}</Link>
                        <span className="basis kind">{kindLabel(w.kind)}</span>
                        <span className={"basis " + (w.basis === "quran" ? "quran" : "tradition")}>{u["b_" + w.basis]}</span>
                      </div>
                      <p>{w.note[L]}</p>
                      {w.refs && <RefChips refs={w.refs} title={u.readVerse} />}
                      {w.source && <SourceLink s={w.source} label={u.source} />}
                    </li>
                  );
                })}
            </ul>
          </>
        ) : prophet && pm ? (
          <>
            <div className="pm-phead">
              <h3>{prophetById[prophet].name[L]}</h3>
              <button className="pm-btn small" onClick={() => chooseProphet(null)}>{t.close}</button>
            </div>
            <p><strong>{t.age}:</strong> {mapData.eras.find((e) => e.id === pm.era)!.title[L]}{" "}
              <span className={"basis " + (pm.eraBasis === "quran" ? "quran" : "tradition")}>
                {pm.eraBasis === "quran" ? t.ageBasisQuran : t.ageBasisTrad}
              </span>
            </p>
            <p>
              <strong>{t.sentTo}:</strong> {pm.people[L]}
              {pm.peopleBasis === "quran" && pm.peopleRefs && <RefChips refs={pm.peopleRefs} title={u.readVerse} />}
              {pm.peopleBasis === "tradition" && pm.peopleSource && (
                <> <span className="basis tradition">{u.b_tradition}</span> <SourceLink s={pm.peopleSource} label={u.source} /></>
              )}
            </p>
            {pinsOf(prophet).length > 0 ? (
              <>
                <p><strong>{t.onMap}:</strong></p>
                <ul className="pm-pins">
                  {pinsOf(prophet).map((pl) => (
                    <li key={pl.id}>
                      <button className="pm-link" onClick={() => setPlaceId(pl.id)}>{pl.label[L]}</button>{" "}
                      <span className={"basis " + (pl.certainty === "quran" ? "quran" : "tradition")}>{t["c_" + pl.certainty]}</span>{" "}
                      <span className="basis kind">{kindLabel(pl.who.find((w) => w.prophet === prophet)!.kind)}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              pm.noPlace && <p><strong>{t.notPlaced}:</strong> {pm.noPlace[L]}</p>
            )}
            <Link href={`/prophets/${prophet}`} className="openlink">{t.open}</Link>
          </>
        ) : (
          <p className="note">{t.prompt}</p>
        )}
      </div>

      <details className="pm-table">
        <summary>{t.tableTitle}</summary>
        <p className="note">{t.tableNote}</p>
        <table>
          <thead>
            <tr><th>{t.prophets}</th><th>{t.age}</th><th>{t.sentTo}</th></tr>
          </thead>
          <tbody>
            {[...PROPHET_ORDER]
              .sort((a, b) => eraRank(mapData.prophets[a].era) - eraRank(mapData.prophets[b].era))
              .map((id) => {
                const m = mapData.prophets[id];
                return (
                  <tr key={id}>
                    <td><Link href={`/prophets/${id}`}>{prophetById[id].name[L]}</Link></td>
                    <td>{mapData.eras.find((e) => e.id === m.era)!.title[L]}</td>
                    <td>
                      {m.people[L]}
                      {m.peopleBasis === "quran" && m.peopleRefs && <RefChips refs={m.peopleRefs} title={u.readVerse} />}
                      {m.peopleBasis === "tradition" && m.peopleSource && (
                        <> <span className="basis tradition">{u.b_tradition}</span> <SourceLink s={m.peopleSource} label={u.source} /></>
                      )}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </details>
    </section>
  );
}
