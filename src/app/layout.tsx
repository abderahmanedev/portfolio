import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { PreferencesProvider } from "@/context/PreferencesContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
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
    default: "Abderrahmane Djouama | جوامع عبد الرحمان",
    template: "%s | Abderrahmane Djouama",
  },
  description:
    "السيرة الرقمية وأعمال جوامع عبد الرحمان، حاصل على ليسانس في الآلية (نظام LMD) من جامعة محمد خيضر بسكرة: تطبيقات سطح المكتب والويب، تعديلات الألعاب، وصيانة الهاردوير. Personal digital CV and portfolio of Abderrahmane Djouama — Licence (Bachelor's) holder in Automatic Control (LMD) from Mohamed Khider University of Biskra building desktop apps, web tools, game mods, and PC hardware solutions.",
  keywords: [
    "Abderrahmane Djouama",
    "Djouama Abderrahmane",
    "جوامع عبد الرحمان",
    "Licence in Automatic Control",
    "ليسانس في الآلية",
    "Automatic Control and Industrial Computing",
    "آلية وإعلام آلي صناعي",
    "Mohamed Khider University of Biskra",
    "جامعة محمد خيضر بسكرة",
    "Biskra",
    "PY-CHALLENGE 2026",
    "Python Desktop Apps",
    "PySide6",
    "Game Modding",
    "PC Hardware Diagnostics",
  ],
  authors: [
    {
      name: "Abderrahmane Djouama",
      url: "https://instagram.com/eng_abderrahmane",
    },
  ],
  creator: "Abderrahmane Djouama",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_DZ"],
    title: "Abderrahmane Djouama | جوامع عبد الرحمان",
    description:
      "Personal digital CV and portfolio of Abderrahmane Djouama, Licence (Bachelor's) holder in Automatic Control (LMD) from Mohamed Khider University of Biskra. Building desktop software, web tools, game mods, and PC hardware troubleshooting.",
    siteName: "Abderrahmane Djouama",
  },
  twitter: {
    card: "summary_large_image",
    title: "جوامع عبد الرحمان | Abderrahmane Djouama",
    description:
      "Licence (Bachelor's) in Automatic Control (LMD) · University of Biskra — Desktop & Web Software, Game Modding, PC Hardware & Tech Content.",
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
      className={`dark ${inter.variable} ${notoArabic.variable} antialiased`}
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
