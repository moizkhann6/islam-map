"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Lang } from "@/lib/data";

const Ctx = createContext<{ L: Lang; setL: (l: Lang) => void }>({ L: "en", setL: () => {} });
export const useLang = () => useContext(Ctx);

function apply(l: Lang) {
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
}

export default function LangProvider({ children }: { children: React.ReactNode }) {
  const [L, setLState] = useState<Lang>("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "ur") {
        setLState("ur");
        apply("ur");
      }
    } catch {}
  }, []);

  const setL = useCallback((l: Lang) => {
    setLState(l);
    apply(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  return <Ctx.Provider value={{ L, setL }}>{children}</Ctx.Provider>;
}
