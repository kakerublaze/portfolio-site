import OnekoCat from "@/components/OnekoCat";
import Footer from "@/components/sections/footer";
import NavigationBar from "@/components/sections/navigation";
import { Toaster } from "@/components/ui/toaster";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Motion from "@/components/motion";
import "./globals.css";

export const metadata = {
  title: {
    template: "%s | Taher Dodia",
    default: "Taher Dodia · Flutter & Mobile App Developer",
  },
  description:
    "Taher Dodia: Flutter & mobile app developer. 4 years, 30+ products shipped, 1M+ downloads across consumer, enterprise, Web3, AI and on-demand apps, plus fast SEO websites.",
  keywords: [
    "Taher Dodia",
    "Flutter Developer",
    "Mobile App Developer",
    "Flutter",
    "React Native",
    "Kotlin",
    "Web Developer",
    "Firebase",
    "Android",
    "iOS",
    "Enterprise Applications",
    "Software Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Taher Dodia" }],
  creator: "Taher Dodia",
  publisher: "Taher Dodia",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://taher-dodia.web.app",
    title: "Taher Dodia - Flutter Developer",
    description:
      "Flutter developer building scalable, production-ready mobile apps for startups and enterprises.",
    siteName: "Taher Dodia Portfolio",
    images: [
      {
        url: "https://taher-dodia.web.app/opengraph.png",
        width: 1200,
        height: 630,
        alt: "Taher Dodia - Flutter Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taher Dodia - Flutter Developer",
    description:
      "Flutter developer building scalable, production-ready mobile apps.",
    images: ["https://taher-dodia.web.app/opengraph.png"],
    creator: "@taher.dodia_",
  },
  alternates: {
    canonical: "https://taher-dodia.web.app",
    types: {
      "application/rss+xml": [
        { url: "https://taher-dodia.web.app/rss.xml", title: "RSS Feed" },
      ],
    },
  },
};
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", adjustFontFallback: false });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", adjustFontFallback: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

import { getConfig } from "@/lib/data";

export default async function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Taher Dodia",
    jobTitle: "Flutter & Mobile App Developer",
    description:
      "Flutter & mobile app developer building consumer apps, enterprise tools and websites.",
    sameAs: ["https://github.com/kakerublaze", "https://www.linkedin.com/in/taher-dodia"],
    url: "https://taher-dodia.web.app",
    image: "https://taher-dodia.web.app/opengraph.png",
  };

  const config = await getConfig();
  const visibleNavLinks = config.navLinks?.filter(link => link.isVisible) || [];

  return (
    <html lang="en" className={`dark ${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <meta name="theme-color" content="#0f0e0d" />
        <meta name="color-scheme" content="dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        
          <div className="relative z-0 grid min-h-[100dvh] grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] overflow-x-clip">
            <div className="bg-aurora" aria-hidden />
            <Motion />
            <NavigationBar navLinks={visibleNavLinks} />
            <main>
              <OnekoCat />
              {children}
            </main>
            <Footer socials={config.socials} />
            <Toaster />
          </div>
        
      </body>
    </html>
  );
}
