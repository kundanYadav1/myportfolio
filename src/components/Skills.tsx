import Section from "./Section";

export default function Skills({ skills }: { skills: string[] }) {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills">
      <ul className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <li
            key={s}
            className="rounded-md border border-line-strong bg-surface-200 px-4 py-2 text-sm font-bold text-ink"
          >
            {s}
          </li>
        ))}
      </ul>
    </Section>
  );
}
