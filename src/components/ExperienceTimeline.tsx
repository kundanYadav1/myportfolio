import type { Experience } from "@/types/content";
import { formatYear } from "@/lib/format";
import Section from "./Section";
import TimelineScroll from "./TimelineScroll";

type Kind = "experience" | "education";

// One timeline: work and study entries merged, newest start date first.
export default function ExperienceTimeline({
  experience,
  education,
}: {
  experience: Experience[];
  education: Experience[];
}) {
  const items: (Experience & { kind: Kind })[] = [
    ...experience.map((e) => ({ ...e, kind: "experience" as const })),
    ...education.map((e) => ({ ...e, kind: "education" as const })),
  ].sort((a, b) => Date.parse(b.startDate) - Date.parse(a.startDate));
  if (items.length === 0) return null;

  return (
    <Section
      id="experience"
      eyebrow="Background"
      title="Experience and education"
    >
      <div className="metal-panel rounded-lg border border-white/10 p-5 sm:p-8">
        <TimelineScroll>
          <ol>
            {items.map((e) => (
              <li
                key={e.id}
                data-active="false"
                className="group relative pb-10 pl-8 last:pb-0"
              >
                <span
                  aria-hidden
                  className="absolute -left-[7px] top-1.5 size-3.5 rounded-full bg-line-strong ring-4 ring-surface-100 transition-colors duration-300 group-data-[active=true]:bg-brand"
                />
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
                  <time dateTime={e.startDate}>{formatYear(e.startDate)}</time>
                  {" – "}
                  {e.endDate ? (
                    <time dateTime={e.endDate}>{formatYear(e.endDate)}</time>
                  ) : (
                    "Present"
                  )}
                  {e.kind === "education" && (
                    <span className="ml-3 rounded-sm bg-brand-tint px-2 py-0.5 text-brand">
                      Education
                    </span>
                  )}
                </p>
                <h3 className="mt-1 text-[1.0625rem] font-bold leading-6">
                  {e.title}{" "}
                  <span className="font-medium text-ink-muted">
                    · {e.organization}
                  </span>
                </h3>
                <p className="mt-2 max-w-2xl whitespace-pre-line leading-7 text-ink-muted">
                  {e.details}
                </p>
              </li>
            ))}
          </ol>
        </TimelineScroll>
      </div>
    </Section>
  );
}
