"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { T } from "@/lib/data";

const NAV = {
  en: { home: "Home", prophets: "Prophets" },
  ur: { home: "ہوم", prophets: "انبیاء" },
};

export default function Header() {
  const { L, setL } = useLang();
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" opacity=".5" />
          </svg>
          <span>{T[L].brand}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/">{NAV[L].home}</Link>
          <Link href="/prophets">{NAV[L].prophets}</Link>
        </nav>
        <div className="lang" role="group" aria-label="Language">
          <button aria-pressed={L === "en"} onClick={() => setL("en")}>English</button>
          <button aria-pressed={L === "ur"} onClick={() => setL("ur")}>اردو</button>
        </div>
      </div>
    </header>
  );
}
