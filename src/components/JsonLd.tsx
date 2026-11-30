import type { ProfileSettings } from "@/types/content";

// Structured data for search engines. Rendered in the page body: the App Router ignores head.tsx.
export default function JsonLd({ profile, siteUrl }: { profile: ProfileSettings; siteUrl: string }) {
  const data: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
      image: profile.profileImageURL ?? undefined,
      sameAs: profile.socials.map((s) => s.url),
      jobTitle: "MERN Stack Developer",
      address: profile.location ? { "@type": "PostalAddress", addressLocality: profile.location } : undefined,
      worksFor: { "@type": "Organization", name: "Freelance Portfolio" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Kundan Prasad Yadav Portfolio",
      url: siteUrl,
    },
  ];

  if (profile.faq?.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: profile.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  // "<" is escaped so content can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
