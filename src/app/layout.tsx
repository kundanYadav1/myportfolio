import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Script from "next/script";
import { SITE_URL } from "@/lib/api";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["500", "700"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["600"], display: "swap" });

const title = "Kundan Prasad Yadav | Full Stack Developer based in Kathmandu, Nepal";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Kundan Prasad Yadav Portfolio",
  category: "technology",
  title: {
    default: title,
    template: "%s | Kundan Prasad Yadav",
  },
  description:
    "Kundan is a B.Tech Computer Engineering graduate from NIMS University Jaipur, a Full Stack developer, and a freelance developer in Kathmandu, Nepal.",
  keywords: [
    "Kundan Prasad Yadav",
    "MERN Stack Developer",
    "Developer in Kathmandu",
    "Freelance Developer Nepal",
    "Next.js Developer",
    "React Developer",
    "React Native Developer",
    "Full Stack Developer Nepal",
    "Computer Engineering Graduate",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Kundan Prasad Yadav" }],
  creator: "Kundan Prasad Yadav",
  publisher: "Kundan Prasad Yadav",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title,
    description:
      "B.Tech Computer Engineering graduate from NIMS University Jaipur, building modern web/android/ios apps and freelance solutions in Kathmandu, Nepal.",
    url: SITE_URL,
    siteName: "Kundan Prasad Yadav",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kundan Prasad Yadav portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "MERN Stack developer and freelance web developer based in Kathmandu, Nepal.",
    creator: "@kundanprasad",
    images: ["/og-image.png"],
  },
  other: {
    "msvalidate.01": "6B5176165543C9FDD35835E961986347",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#121815" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <script 
        async 
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1593282082849953" crossOrigin="anonymous">
        </script>
        {/* Cloudflare Web Analytics */}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon='{"token": "424680281d394dd6969077627861f8d8"}'
        />
        {/* End Cloudflare Web Analytics */}
      </body>
    </html>
  );
}
