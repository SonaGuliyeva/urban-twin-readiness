import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { IT } from "./it";

/**
 * Two interface languages: English (default) and Italian.
 *
 * The language is chosen on the client, in this order: `?lang=it|en` in the address (so a link
 * can be shared in one language), the visitor's last choice (localStorage), then the browser
 * language. The server always renders English; the switch happens right after hydration.
 *
 * Use `t(en, it)` for interface text written in the component, and `tr(en)` for text that comes
 * from the data files: it looks the English string up in the Italian dictionary (./it.ts) and
 * falls back to English when no translation exists.
 */
export type Lang = "en" | "it";

const KEY = "utr-lang";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

function isLang(v: unknown): v is Lang {
  return v === "en" || v === "it";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let chosen: Lang | undefined;
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (isLang(q)) chosen = q;
    } catch {
      /* no address available */
    }
    if (!chosen) {
      try {
        const s = window.localStorage.getItem(KEY);
        if (isLang(s)) chosen = s;
      } catch {
        /* storage unavailable */
      }
    }
    if (!chosen && navigator.language?.toLowerCase().startsWith("it")) chosen = "it";
    if (chosen) setLangState(chosen);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      /* storage unavailable: the choice lasts for this visit */
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Translation helpers for the current language. */
export function useT() {
  const { lang } = useContext(LangContext);
  const locale = lang === "it" ? "it-IT" : "en-GB";
  return {
    lang,
    locale,
    t: (en: string, it: string) => (lang === "it" ? it : en),
    tr: (en: string | undefined) => (en ? (lang === "it" ? (IT[en] ?? en) : en) : ""),
    num: (v: number, opts?: Intl.NumberFormatOptions) => v.toLocaleString(locale, opts),
  };
}

/** Plain lookup outside React (for example in data helpers). */
export function translate(en: string, lang: Lang) {
  return lang === "it" ? (IT[en] ?? en) : en;
}

/** EN | IT switch for the site header. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={lang === "it" ? "Lingua" : "Language"}
      className={`inline-flex overflow-hidden rounded-md border border-border text-xs font-semibold ${className}`}
    >
      {(["en", "it"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1.5 uppercase transition-colors ${
            lang === l
              ? "bg-primary text-primary-foreground"
              : "bg-surface-elevated text-muted-foreground hover:bg-muted"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
