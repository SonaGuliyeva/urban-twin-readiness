import { useState, type ReactNode } from "react";
import { useT } from "@/i18n";

/** A priority group in the list of data to add: open or folded, always shown when printing. */
export function Tier({
  step,
  title,
  hint,
  count,
  defaultOpen = false,
  children,
}: {
  step: number;
  title: string;
  hint: string;
  count: number;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const { t } = useT();
  if (count === 0) return null;
  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-border first:mt-5 print:mt-3 print:border-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`flex w-full items-center gap-4 px-4 py-3 text-left transition-colors print:cursor-default print:px-0 ${
          open ? "bg-muted/50" : "hover:bg-muted/40"
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
            step === 1
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-card text-foreground/80"
          }`}
        >
          {step}
        </span>
        <span className="min-w-0 flex-1">
          <span className="font-serif text-lg text-foreground">{title}</span>
          <span className="block text-sm text-muted-foreground sm:ml-2 sm:inline">
            {count} {count === 1 ? t("dataset", "dato") : t("datasets", "dati")}, {hint}
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform print:hidden ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className={`px-4 print:px-0 ${open ? "" : "hidden print:block"}`}>{children}</div>
    </div>
  );
}
