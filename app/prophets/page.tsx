import type { Metadata } from "next";
import ProphetsTree from "@/components/ProphetsTree";

export const metadata: Metadata = {
  title: "Prophets | Islam Map",
  description: "The 25 prophets named in the Quran, with verse references and family links.",
};

export default function Page() {
  return <ProphetsTree />;
}
