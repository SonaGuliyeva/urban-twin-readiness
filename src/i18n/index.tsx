import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { IT } from "./it";
import { FR } from "./fr";

/**
 * Three interface languages: English (default), Italian and French.
 *
 * The language is chosen on the client, in this order: `?lang=en|it|fr` in the address (so a link
 * can be shared in one language), the visitor's last choice (localStorage), then the browser
 * language. The server always renders English; the switch happens right after hydration.
 *
 * Use `t(en, it, fr?)` for interface text written in the component. French comes from the third
 * argument when given (needed for text with numbers in it), otherwise from the French dictionary
 * (./fr.ts) keyed by the English string. Use `tr(en)` for text from the data files: it looks the
 * English string up in the Italian or French dictionary. Missing translations fall back to English.
 */
export type Lang = "en" | "it" | "fr";
export const LANGS: Lang[] = ["en", "it", "fr"];

const KEY = "utr-lang";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

function isLang(v: unknown): v is Lang {
  return v === "en" || v === "it" || v === "fr";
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
    if (!chosen) {
      const nav = navigator.language?.toLowerCase() ?? "";
      if (nav.startsWith("it")) chosen = "it";
      else if (nav.startsWith("fr")) chosen = "fr";
    }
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
  const locale = lang === "it" ? "it-IT" : lang === "fr" ? "fr-FR" : "en-GB";
  return {
    lang,
    locale,
    t: (en: string, it: string, fr?: string) =>
      lang === "it" ? it : lang === "fr" ? (fr ?? FR[en] ?? en) : en,
    tr: (en: string | undefined) =>
      en ? (lang === "it" ? (IT[en] ?? en) : lang === "fr" ? (FR[en] ?? en) : en) : "",
    num: (v: number, opts?: Intl.NumberFormatOptions) => v.toLocaleString(locale, opts),
  };
}

/** Plain lookup outside React (for example in data helpers). */
export function translate(en: string, lang: Lang) {
  return lang === "it" ? (IT[en] ?? en) : lang === "fr" ? (FR[en] ?? en) : en;
}

/** EN | IT | FR switch for the site header. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={lang === "it" ? "Lingua" : lang === "fr" ? "Langue" : "Language"}
      className={`inline-flex overflow-hidden rounded-md border border-border text-xs font-semibold ${className}`}
    >
      {LANGS.map((l) => (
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
