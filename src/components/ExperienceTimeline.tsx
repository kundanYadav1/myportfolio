import type { Experience } from "@/types/content";
import { formatYear } from "@/lib/format";
import Section from "./Section";

export default function ExperienceTimeline({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;

  return (
    <Section id="experience" eyebrow="Background" title="Experience and education">
      <ol className="relative ml-2 border-l border-line-strong">
        {items.map((e) => (
          <li key={e.id} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden
              className={`absolute -left-[7px] top-1.5 size-3.5 rounded-full ring-4 ring-surface-100 ${
                e.endDate ? "bg-line-strong" : "bg-brand"
              }`}
            />
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
              <time dateTime={e.startDate}>{formatYear(e.startDate)}</time>
              {" – "}
              {e.endDate ? <time dateTime={e.endDate}>{formatYear(e.endDate)}</time> : "Present"}
            </p>
            <h3 className="mt-1 text-[1.0625rem] font-bold leading-6">
              {e.title} <span className="font-medium text-ink-muted">· {e.organization}</span>
            </h3>
            <p className="mt-2 max-w-2xl whitespace-pre-line leading-7 text-ink-muted">{e.details}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
