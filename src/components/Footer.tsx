import Image from "next/image";
import type { ProfileSettings } from "@/types/content";

const rowLink = "inline-flex min-h-12 items-center font-bold text-brand underline-offset-4 hover:underline";

export default function Footer({ profile }: { profile: ProfileSettings }) {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-line bg-surface-200">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.06em] text-brand">Contact</p>
        <h2 className="mt-2 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Have a project in mind? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-ink-muted">
          I take on freelance work for websites and web applications in Nepal and remotely. Send a short note on what
          you need and I will reply with next steps.
        </p>

        <dl className="mt-8 grid gap-x-10 gap-y-2 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`} className={`${rowLink} break-all`}>
                {profile.email}
              </a>
            </dd>
          </div>
          {profile.phone && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className={rowLink}>
                  {profile.phone}
                </a>
              </dd>
            </div>
          )}
          {profile.socials.map((s) => (
            <div key={s.url}>
              <dt className="text-xs font-bold uppercase tracking-[0.06em] text-ink-muted">{s.label}</dt>
              <dd>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  {s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex items-center gap-4 text-sm text-ink-muted">
          <Image src="/kosh-icon.svg" alt="" width={48} height={48} unoptimized className="size-12" />
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
