import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { PreferencesProvider } from "@/context/PreferencesContext";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F3EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0D" },
  ],
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "المهندس عبد الرحمان | Eng Abderrahmane — Portfolio",
    template: "%s | Eng Abderrahmane",
  },
  description:
    "طالب آلية وإعلام آلي صناعي بجامعة محمد خيضر بسكرة، مطوّر برمجيات وأنظمة أتمتة، وصانع محتوى تقني. Automation & Industrial Computing student at Mohamed Khider University of Biskra building web platforms, Python automation, Telegram bots, and Java Minecraft plugins & mods.",
  keywords: [
    "Eng Abderrahmane",
    "المهندس عبد الرحمان",
    "Abderrahmane",
    "Automation and Industrial Computing",
    "آلية وإعلام آلي صناعي",
    "Mohamed Khider University of Biskra",
    "جامعة محمد خيضر بسكرة",
    "Biskra",
    "SpyWeb TECH",
    "PY-CHALLENGE 2026",
    "Minecraft Paper Plugin",
    "Fabric Mod",
    "Python Automation",
    "Telegram Bots",
  ],
  authors: [
    {
      name: "Eng Abderrahmane",
      url: "https://instagram.com/eng_abderrahmane",
    },
  ],
  creator: "Eng Abderrahmane",
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    alternateLocale: ["en_US"],
    title: "المهندس عبد الرحمان | Eng Abderrahmane — Portfolio",
    description:
      "Automation & Industrial Computing student at Mohamed Khider University of Biskra. Full-stack web apps, Python automation & Telegram bots, Java Minecraft plugins & mods, and ~25K student tech community.",
    siteName: "Eng Abderrahmane",
  },
  twitter: {
    card: "summary_large_image",
    title: "المهندس عبد الرحمان | Eng Abderrahmane",
    description:
      "Automation & Industrial Computing · Full-Stack Web, Python Bots, Java (Paper/Fabric) & Tech Education.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("abderrahmane-theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="light"
      suppressHydrationWarning
      className={`${ibmPlexSansArabic.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <PreferencesProvider>
          <MotionProvider>{children}</MotionProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
