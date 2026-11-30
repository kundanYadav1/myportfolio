import type { FaqItem } from "@/types/content";
import Section from "./Section";

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Section id="faq" eyebrow="Questions" title="Common questions">
      <div className="flex max-w-3xl flex-col gap-3">
        {items.map((item) => (
          <details key={item.question} className="group rounded-lg border border-line bg-surface-200 shadow-card">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden className="text-xl leading-none text-brand group-open:hidden">
                +
              </span>
              <span aria-hidden className="hidden text-xl leading-none text-brand group-open:inline">
                −
              </span>
            </summary>
            <p className="px-5 pb-5 leading-7 text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
