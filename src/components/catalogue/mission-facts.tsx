import type { EOMission } from "@/data/eo-catalogue";

export const ACCESS_STYLE: Record<EOMission["access"], string> = {
  Free: "bg-primary/10 text-primary",
  Commercial: "bg-amber-500/15 text-amber-800",
  Varies: "bg-muted text-foreground/80",
};

export function AccessBadge({ access }: { access: EOMission["access"] }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${ACCESS_STYLE[access]}`}
    >
      {access}
    </span>
  );
}

/** The three numbers a city needs to judge a satellite: detail, strip width and revisit. */
export function MissionFacts({ m }: { m: EOMission }) {
  const facts = [
    ["Detail", m.resolution],
    ["Strip width", m.swath],
    ["Revisit", m.revisit],
  ];
  return (
    <dl className="divide-y divide-border rounded-md bg-muted/40 px-3">
      {facts.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-1.5">
          <dt className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {k}
          </dt>
          <dd
            className={`text-right text-sm ${
              v === "Not listed" ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            {v.split("; ").map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
