import OnekoCat from "@/components/OnekoCat";
import Footer from "@/components/sections/footer";
import NavigationBar from "@/components/sections/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { Goldman } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: {
    template: "%s | Taher Dodia",
    default: "Taher Dodia - Flutter Developer",
  },
  description:
    "Hi, I’m Taher Dodia — a Flutter developer focused on building production-grade mobile applications that solve real-world problems.",
  keywords: [
    "Taher Dodia",
    "Flutter Developer",
    "Mobile App Developer",
    "Flutter",
    "Node.js",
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
    icon: "https://notion-avatar.app/api/svg/eyJmYWNlIjo0LCJub3NlIjozLCJtb3V0aCI6MSwiZXllcyI6MTAsImV5ZWJyb3dzIjoxLCJnbGFzc2VzIjoxMCwiaGFpciI6MzIsImFjY2Vzc29yaWVzIjowLCJkZXRhaWxzIjowLCJiZWFyZCI6MCwiZmxpcCI6MSwiY29sb3IiOiJ0cmFuc3BhcmVudCIsInNoYXBlIjoibm9uZSJ9",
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
  instagram: {
    card: "summary_large_image",
    title: "Taher Dodia - Flutter Developer",
    description:
      "Flutter developer building scalable, production-ready mobile apps.",
    images: ["https://taher-dodia.web.app.com/opengraph.png"],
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
const goldmanFont = Goldman({ subsets: ["latin"], weight: "400" });

import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

async function getConfig() {
  try {
    const docRef = doc(db, "config", "main");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
  } catch (error) {
    console.error("Error fetching config:", error);
  }
  return { navLinks: [], intros: [], aboutMe: {} };
}

import InteractiveBackground from "@/components/InteractiveBackground";

export default async function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Taher Dodia",
    jobTitle: "Flutter Developer",
    description:
      "Flutter developer specializing in building scalable, production-grade mobile applications.",
    url: "https://taher-dodia.web.app",
    image: "https://taher-dodia.web.app/opengraph.png",
  };

  const config = await getConfig();
  const visibleNavLinks = config.navLinks?.filter(link => link.isVisible) || [];

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark light" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="grid min-h-[100dvh] grid-rows-[auto_1fr_auto] overflow-x-hidden relative z-0">
            <InteractiveBackground />
            <NavigationBar navLinks={visibleNavLinks} />
            <main className={goldmanFont.className}>
              <OnekoCat />
              {children}
              {/* <FloatingSkull /> */}
            </main>
            <Footer />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
