import raw from "@/content/map.json";
import type { Source } from "@/lib/prophets";

type Bi = { en: string; ur: string };
export type Certainty = "quran" | "tradition" | "disputed";
export type Precision = "exact" | "area" | "region";
export type Kind = "mission" | "home" | "event" | "burial";
export type Era = { id: string; basis: "quran" | "mixed" | "tradition" | "none"; title: Bi; note: Bi; refs: string[]; sources: Source[] };
export type Who = {
  prophet: string;
  kind: Kind;
  note: Bi;
  basis: "quran" | "tradition" | "scripture";
  refs?: string[];
  source?: Source;
};
export type Place = {
  id: string;
  lat: number;
  lng: number;
  label: Bi;
  precision: Precision;
  certainty: Certainty;
  who: Who[];
  refs?: string[];
  sources: Source[];
  note?: Bi;
};
export type ProphetMap = {
  era: string;
  eraBasis: "quran" | "tradition";
  people: Bi;
  peopleBasis?: "quran" | "tradition";
  peopleRefs?: string[];
  peopleSource?: Source;
  noPlace?: Bi;
};

export const mapData = raw as unknown as {
  eras: Era[];
  prophets: Record<string, ProphetMap>;
  places: Place[];
  principle: { refs: string[]; source: Source };
};

export const ERA_ORDER = ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e0"];

export type Geo = {
  W: number;
  H: number;
  land: string;
  pins: Record<string, [number, number]>;
  presets: { id: string; vb: [number, number, number, number] }[];
  labels: { x: number; y: number; en: string; ur: string; kind: "sea" | "land" }[];
};
