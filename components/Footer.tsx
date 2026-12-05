"use client";
import { useLang } from "./LangProvider";
import { T } from "@/lib/data";

export default function Footer() {
  const { L } = useLang();
  return (
    <footer>
      <div className="wrap"><span>{T[L].foot}</span></div>
    </footer>
  );
}
