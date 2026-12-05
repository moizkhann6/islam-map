import type { Metadata } from "next";
import ProphetsTree from "@/components/ProphetsTree";
import ProphetsMap from "@/components/ProphetsMap";
import WorldLanguages from "@/components/WorldLanguages";
import { buildGeo, buildWorldGeo } from "@/lib/mapgeo";

export const metadata: Metadata = {
  title: "Prophets | Islam Map",
  description: "The 25 prophets named in the Quran: where and when each was sent, the world and its languages in each age, with verse references and family links.",
};

export default function Page() {
  return (
    <ProphetsTree
      map={
        <>
          <ProphetsMap geo={buildGeo()} />
          <WorldLanguages geo={buildWorldGeo()} />
        </>
      }
    />
  );
}
