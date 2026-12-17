import Image from "next/image";

const linkClass =
  "inline-flex min-h-12 items-center rounded-md px-3 text-sm font-bold text-ink-muted transition-colors hover:text-ink";

export default function Navbar({
  name,
  blogUrl,
  tutorialUrl,
  hasSkills,
  hasAchievements,
  hasFaq,
}: {
  name: string;
  blogUrl: string | null;
  tutorialUrl: string;
  hasSkills: boolean;
  hasAchievements: boolean;
  hasFaq: boolean;
}) {
  const links = [
    { href: "#projects", label: "Projects" },
    ...(hasSkills ? [{ href: "#skills", label: "Skills" }] : []),
    { href: "#experience", label: "Background" },
    ...(hasAchievements ? [{ href: "#achievements", label: "Achievements" }] : []),
    ...(hasFaq ? [{ href: "#faq", label: "Questions" }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface-100/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <a
          href="#top"
          className="flex min-h-12 items-center gap-3 font-bold tracking-tight"
          aria-label={`${name}, back to top`}
        >
          <Image src="/kosh-icon.svg" alt="" width={48} height={48} unoptimized priority className="size-12" />
          <span className="hidden sm:inline">{name}</span>
        </a>
        <ul className="flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href} className="hidden md:block">
              <a href={l.href} className={linkClass}>
                {l.label}
              </a>
            </li>
          ))}
          {blogUrl && (
            <li className="hidden md:block">
              <a href={blogUrl} className={linkClass}>
                Blog
              </a>
            </li>
          )}
          {/* Shown on phones too, unlike the in-page links. */}
          <li>
            <a href={tutorialUrl} className={linkClass}>
              Tutorial
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-md bg-brand px-5 text-sm font-bold text-on-brand transition-opacity hover:opacity-90"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
