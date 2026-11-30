import Image from "next/image";
import type { Project } from "@/types/content";
import Section from "./Section";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li
            key={p.id}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface-200 shadow-card transition-colors hover:border-brand"
          >
            {p.imageURL ? (
              <Image
                src={p.imageURL}
                alt=""
                width={640}
                height={400}
                unoptimized
                className="aspect-[8/5] w-full object-cover"
              />
            ) : (
              <div aria-hidden className="aspect-[8/5] w-full bg-brand-tint" />
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-[1.0625rem] font-bold leading-6">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {p.title}
                    <span aria-hidden className="ml-1 text-brand">
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{p.description}</p>
              {p.techStack.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.techStack.map((t) => (
                    <li key={t} className="rounded-sm bg-surface-300 px-2.5 py-1 text-xs font-bold text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
