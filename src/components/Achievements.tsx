import Image from "next/image";
import { formatDate } from "@/lib/format";
import type { Achievement } from "@/types/content";
import Section from "./Section";

export default function Achievements({ items }: { items: Achievement[] }) {
  if (items.length === 0) return null;

  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <li
            key={a.id}
            className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface-200 shadow-card"
          >
            {a.imageURL && (
              <Image
                src={a.imageURL}
                alt=""
                width={640}
                height={400}
                unoptimized
                className="aspect-[8/5] w-full object-cover"
              />
            )}
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
              <h3 className="mt-1 text-[1.0625rem] font-bold leading-6">{a.title}</h3>
              {a.issuer && <p className="text-sm font-medium text-ink-muted">{a.issuer}</p>}
              {a.description && <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{a.description}</p>}
              {a.link && (
                <a
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 w-fit items-center text-sm font-bold text-brand underline-offset-4 hover:underline"
                >
                  View
                  <span aria-hidden className="ml-1">
                    ↗
                  </span>
                  <span className="sr-only"> {a.title} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
