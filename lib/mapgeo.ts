import "server-only";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import land50 from "world-atlas/land-50m.json";
import land110 from "world-atlas/land-110m.json";
import { mapData, worldData, type Geo, type WorldGeo } from "./mapdata";

const W = 1000;
// lon0, lat0, lon1, lat1
const REGION = [24, 11, 58, 39] as const;
const PRESETS: { id: string; box: [number, number, number, number] }[] = [
  { id: "levant", box: [27, 27, 40, 38] },
  { id: "arabia", box: [34, 13, 54, 30] },
  { id: "iraq", box: [38, 29, 49, 38.5] },
];
const LABELS: Geo["labels"] = [
  { x: 28, y: 34.6, en: "Mediterranean Sea", ur: "بحیرۂ روم", kind: "sea" },
  { x: 38.3, y: 21.5, en: "Red Sea", ur: "بحیرۂ احمر", kind: "sea" },
  { x: 51.6, y: 26.8, en: "Persian Gulf", ur: "خلیجِ فارس", kind: "sea" },
  { x: 54.5, y: 14.2, en: "Arabian Sea", ur: "بحیرۂ عرب", kind: "sea" },
  { x: 44.5, y: 24, en: "ARABIA", ur: "جزیرہ نمائے عرب", kind: "land" },
  { x: 29.2, y: 27.3, en: "EGYPT", ur: "مصر", kind: "land" },
  { x: 43.5, y: 33.6, en: "MESOPOTAMIA", ur: "بین النہرین", kind: "land" },
];

export function buildGeo(): Geo {
  const corners = {
    type: "MultiPoint" as const,
    coordinates: [
      [REGION[0], REGION[1]],
      [REGION[2], REGION[1]],
      [REGION[2], REGION[3]],
      [REGION[0], REGION[3]],
    ],
  };
  const proj = geoMercator().fitWidth(W, corners);
  const [[, y0], [, y1]] = geoPath(proj).bounds(corners);
  const H = Math.ceil(y1 - y0);
  proj.translate([proj.translate()[0], proj.translate()[1] - y0]);
  proj.clipExtent([[-60, -60], [W + 60, H + 60]]);

  const topo = land50 as unknown as Parameters<typeof feature>[0];
  const landFeature = feature(topo, (land50 as any).objects.land);
  const land = geoPath(proj).digits(1)(landFeature as any) ?? "";

  const xy = (lng: number, lat: number): [number, number] => {
    const p = proj([lng, lat])!;
    return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
  };
  const pins: Geo["pins"] = {};
  for (const pl of mapData.places) pins[pl.id] = xy(pl.lng, pl.lat);

  const presets: Geo["presets"] = [{ id: "all", vb: [0, 0, W, H] }];
  for (const p of PRESETS) {
    const [ax, ay] = xy(p.box[0], p.box[3]);
    const [bx, by] = xy(p.box[2], p.box[1]);
    presets.push({ id: p.id, vb: [ax, ay, bx - ax, by - ay] });
  }
  const labels = LABELS.map((l) => {
    const [x, y] = xy(l.x, l.y);
    return { ...l, x, y };
  });
  return { W, H, land, pins, presets, labels };
}

export function buildWorldGeo(): WorldGeo {
  // Europe, Africa and Asia: where every place in the snapshots lies.
  const box = [-14, -8, 124, 62] as const;
  const corners = {
    type: "MultiPoint" as const,
    coordinates: [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]],
  };
  const proj = geoMercator().fitWidth(W, corners);
  const [[, y0], [, y1]] = geoPath(proj).bounds(corners);
  const H = Math.ceil(y1 - y0);
  proj.translate([proj.translate()[0], proj.translate()[1] - y0]);
  proj.clipExtent([[-40, -40], [W + 40, H + 40]]);
  const topo = land110 as unknown as Parameters<typeof feature>[0];
  const landFeature = feature(topo, (land110 as any).objects.land);
  const land = geoPath(proj).digits(1)(landFeature as any) ?? "";
  const xy = (lng: number, lat: number): [number, number] => {
    const p = proj([lng, lat])!;
    return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
  };
  const pts: WorldGeo["pts"] = {};
  for (const s of worldData.snapshots) for (const e of s.entries) pts[e.id] = xy(e.lng, e.lat);
  return { W, H, land, pts, makkah: xy(worldData.makkah.lng, worldData.makkah.lat) };
}
