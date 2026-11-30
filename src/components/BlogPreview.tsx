"use client";

import { useRef } from "react";
import type { BlogPostSummary } from "@/types/content";
import { formatDate } from "@/lib/format";

export default function BlogPreview({ posts, blogUrl }: { posts: BlogPostSummary[]; blogUrl: string }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-title" className="scroll-mt-20 py-16 sm:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-brand">From the blog</p>
          <h2 id="blog-title" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Latest writing
          </h2>
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d)}
              aria-label={d < 0 ? "Previous posts" : "Next posts"}
              className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-brand hover:text-brand"
            >
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={track}
        className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2"
      >
        {posts.map((p) => (
          <li key={p.id} className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-3rem)/3)] sm:min-w-[260px]">
            <a
              href={`${blogUrl}/blogs/${p.slug}`}
              className="flex h-full flex-col rounded-lg border border-line bg-surface-200 p-6 shadow-card transition-colors hover:border-brand"
            >
              <time dateTime={p.createdAt} className="text-xs font-bold text-ink-muted">
                {formatDate(p.createdAt)}
              </time>
              <h3 className="mt-3 text-[1.0625rem] font-bold leading-6">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{p.description}</p>
              <span className="mt-5 text-sm font-bold text-brand">Read post →</span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href={blogUrl}
        className="mt-8 inline-flex min-h-12 items-center text-sm font-bold text-brand underline-offset-4 hover:underline"
      >
        See all posts ↗
      </a>
    </section>
  );
}
