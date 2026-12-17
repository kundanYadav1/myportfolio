import type { TutorialSummary } from "@/types/content";

/** The most read lessons from the blog's tutorials. Hidden until there are some. */
export default function TutorialPreview({ lessons, blogUrl }: { lessons: TutorialSummary[]; blogUrl: string }) {
  if (lessons.length === 0) return null;

  return (
    <section id="tutorials" aria-labelledby="tutorials-title" className="scroll-mt-20 py-16 sm:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.06em] text-brand">Most read</p>
      <h2 id="tutorials-title" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Tutorials
      </h2>

      <ul className="mt-8 grid gap-6 sm:grid-cols-3">
        {lessons.map((l) => (
          <li key={l.id}>
            <a
              href={`${blogUrl}/tutorials/${l.subject.slug}/${l.slug}/`}
              className="flex h-full flex-col rounded-lg border border-line bg-surface-200 p-6 shadow-card transition-colors hover:border-brand"
            >
              <span className="text-xs font-bold text-ink-muted">{l.subject.name}</span>
              <h3 className="mt-3 text-[1.0625rem] font-bold leading-6">{l.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{l.excerpt}</p>
              <span className="mt-5 text-sm font-bold text-brand">Start learning →</span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href={`${blogUrl}/tutorials/`}
        className="mt-8 inline-flex min-h-12 items-center text-sm font-bold text-brand underline-offset-4 hover:underline"
      >
        See all tutorials ↗
      </a>
    </section>
  );
}
