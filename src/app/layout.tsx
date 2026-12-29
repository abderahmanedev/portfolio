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
  themeColor: "#0E0E0D",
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
    default: "Eng Abderrahmane | المهندس عبد الرحمان — Portfolio",
    template: "%s | Eng Abderrahmane",
  },
  description:
    "طالب آلية وإعلام آلي صناعي بجامعة محمد خيضر بسكرة؛ أبني تطبيقات سطح المكتب والويب، تعديلات الألعاب، وأعمل على تشخيص وإصلاح الهاردوير والمحتوى التقني. Automation & Industrial Computing student at Mohamed Khider University of Biskra building desktop apps, web tools, game mods, and PC hardware solutions.",
  keywords: [
    "Eng Abderrahmane",
    "المهندس عبد الرحمان",
    "Abderrahmane",
    "Automation and Industrial Computing",
    "آلية وإعلام آلي صناعي",
    "Mohamed Khider University of Biskra",
    "جامعة محمد خيضر بسكرة",
    "Biskra",
    "SEES Modern",
    "PY-CHALLENGE 2026",
    "Python Desktop Apps",
    "PySide6",
    "Game Modding",
    "PC Hardware Diagnostics",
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
    locale: "en_US",
    alternateLocale: ["ar_DZ"],
    title: "Eng Abderrahmane | المهندس عبد الرحمان — Portfolio",
    description:
      "Automation & Industrial Computing student at Mohamed Khider University of Biskra. Building desktop software, web tools, game mods, and PC hardware troubleshooting.",
    siteName: "Eng Abderrahmane",
  },
  twitter: {
    card: "summary_large_image",
    title: "المهندس عبد الرحمان | Eng Abderrahmane",
    description:
      "Automation & Industrial Computing Student • Desktop & Web Software, Game Modding, PC Hardware & Tech Content.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const preferencesInitScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("abderrahmane-theme");if(t==="light"){r.classList.remove("dark");r.setAttribute("data-theme","light");r.style.colorScheme="light";}else{r.classList.add("dark");r.setAttribute("data-theme","dark");r.style.colorScheme="dark";}var l=localStorage.getItem("abderrahmane-lang");if(l==="ar"){r.lang="ar";r.dir="rtl";}else{r.lang="en";r.dir="ltr";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
      className={`dark ${ibmPlexSansArabic.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <PreferencesProvider>
          <MotionProvider>{children}</MotionProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
