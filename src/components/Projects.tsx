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
              {p.apkURL && (
                // relative z-10 keeps the button clickable above the card-wide stretched link.
                <a
                  href={p.apkURL}
                  download
                  rel="noopener noreferrer"
                  className="relative z-10 mt-5 inline-flex min-h-12 w-fit items-center gap-2 rounded-md bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90"
                >
                  <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 3v10m0 0-4-4m4 4 4-4M4 17h12" />
                  </svg>
                  Download APK
                  <span className="sr-only"> for {p.title}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
