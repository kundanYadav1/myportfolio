import Image from "next/image";
import type { ProfileSettings } from "@/types/content";
import { initials } from "@/lib/format";

const outlineBtn =
  "inline-flex min-h-12 items-center rounded-md border border-line-strong px-6 text-sm font-bold transition-colors hover:border-brand hover:text-brand";

export default function Hero({ profile }: { profile: ProfileSettings }) {
  return (
    <section
      id="top"
      className="flex flex-col-reverse items-start gap-10 pt-14 pb-12 sm:flex-row sm:items-center sm:justify-between sm:pt-24 sm:pb-20"
    >
      <div className="max-w-2xl">
        <p className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-on-accent">
          Open to freelance work
        </p>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">
          {profile.name}
          {profile.location && ` · ${profile.location}`}
        </p>
        <h1 className="mt-3 font-display text-[2.75rem] font-semibold leading-[1.1] text-balance sm:text-6xl">
          {profile.heroTitle}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted text-pretty">{profile.heroSubtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center rounded-md bg-brand px-6 text-sm font-bold text-on-brand transition-opacity hover:opacity-90"
          >
            View projects
          </a>
          {profile.resumeURL && (
            <a href={profile.resumeURL} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
              Download résumé
            </a>
          )}
          <a href="#contact" className={outlineBtn}>
            Get in touch
          </a>
        </div>
      </div>

      {profile.profileImageURL ? (
        <Image
          src={profile.profileImageURL}
          alt={`Portrait of ${profile.name}`}
          width={176}
          height={176}
          priority
          unoptimized
          className="size-32 shrink-0 rounded-full object-cover ring-2 ring-brand sm:size-44"
        />
      ) : (
        <div
          aria-hidden
          className="grid size-32 shrink-0 place-items-center rounded-full bg-brand-tint font-display text-4xl font-semibold text-brand sm:size-44 sm:text-5xl"
        >
          {initials(profile.name)}
        </div>
      )}
    </section>
  );
}
