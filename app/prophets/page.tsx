import type { Metadata } from "next";
import ProphetsTree from "@/components/ProphetsTree";
import ProphetsMap from "@/components/ProphetsMap";
import { buildGeo } from "@/lib/mapgeo";

export const metadata: Metadata = {
  title: "Prophets | Islam Map",
  description: "The 25 prophets named in the Quran: where and when each was sent, with verse references and family links.",
};

export default function Page() {
  return <ProphetsTree map={<ProphetsMap geo={buildGeo()} />} />;
}
