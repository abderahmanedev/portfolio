import type { BilingualText } from "@/data/site";

export interface WorkshopPhoto {
  src: string;
  alt: BilingualText;
  /** Optional Tailwind object-position class (e.g. "object-[50%_20%]") or CSS value */
  objectPosition?: string;
}

export interface Workshop {
  id: string;
  date: string | BilingualText;
  title: BilingualText;
  location: BilingualText;
  organizer?: BilingualText;
  role: BilingualText;
  summary: BilingualText;
  topics: string[];
  coverageUrl?: string;
  photos: WorkshopPhoto[];
}

export const workshopsData: Workshop[] = [
  {
    id: "prompt-engineering-lithium-2026",
    date: {
      en: "18 NOV 2026 · 11:30–13:30",
      ar: "18 نوفمبر 2026 · \u206611:30–13:30\u2069",
    },
    title: {
      en: "The Art of Prompt Engineering & Custom Event Check-in Platform",
      ar: "فن هندسة الأوامر: أسرار التحدث مع الذكاء الاصطناعي (+ نظام التسجيل)",
    },
    location: {
      en: "Defense Hall, Faculty of Science & Technology — Univ. of Biskra",
      ar: "قاعة المناقشات، كلية العلوم والتكنولوجيا — جامعة محمد خيضر بسكرة",
    },
    organizer: {
      en: "LITHIUM Club",
      ar: "نادي LITHIUM للتقنية والابتكار",
    },
    role: {
      en: "Instructor & Platform Developer",
      ar: "مؤطّر الدورة ومطوّر منصة التسجيل",
    },
    summary: {
      en: "Led a 2-hour hands-on workshop organized by LITHIUM Club and opened by the Faculty Dean, focusing on structured prompting for study, coding, and research. To avoid manual sign-in sheets, I also built a dedicated web registration platform with live seat tracking, instant QR ticket generation, and automated email delivery for smooth check-in at the door.",
      ar: "تأطير ورشة تطبيقية لمدة ساعتين بتنظيم من نادي LITHIUM وبافتتاح رسمي من عميد الكلية، ركّزت على صياغة الأوامر بفعالية للدراسة والبرمجة والبحث. ولتفادي التسجيل الورقي التقليدي، طوّرت موقعاً مخصصاً للدورة يدعم متابعة المقاعد المتبقية مباشرة، وتوليد تذكرة QR رقمية تُرسل فورياً عبر البريد الإلكتروني لتنظيم دخول الحضور.",
    },
    topics: [
      "Prompt Engineering",
      "Custom Web App",
      "QR Ticketing",
      "Live Seat Counter",
      "LITHIUM Club",
    ],
    coverageUrl: "https://www.facebook.com/share/p/1KX3zwK1BY/",
    photos: [
      {
        src: "/workshops/prompt-engineering-2026/1-presenting.jpg",
        alt: {
          en: "Abderrahmane Djouama presenting prompt engineering techniques on stage",
          ar: "جوامع عبد الرحمان أثناء تقديم محاور دورة هندسة الأوامر",
        },
        objectPosition: "object-[50%_20%]",
      },
      {
        src: "/workshops/prompt-engineering-2026/2-registration-app.jpg",
        alt: {
          en: "Custom registration web app built for LITHIUM Club with automated QR ticketing",
          ar: "واجهة موقع التسجيل المخصص وتوليد تذاكر QR الرقمية للدورة",
        },
      },
      {
        src: "/workshops/prompt-engineering-2026/audience.jpg",
        alt: {
          en: "Students attending the session at the Faculty Defense Hall",
          ar: "حضور وتفاعل الطلبة داخل قاعة المناقشات بالكلية",
        },
      },
      {
        src: "/workshops/prompt-engineering-2026/4-opening.jpg",
        alt: {
          en: "Official opening remarks by the Dean of the Faculty of Science and Technology",
          ar: "كلمة الافتتاح الرسمي من طرف عميد كلية العلوم والتكنولوجيا",
        },
        objectPosition: "object-[50%_20%]",
      },
    ],
  },
  /**
   * Add more workshops or talks by copying this template:
   *
   * {
   *   id: "workshop-slug",
   *   date: "MAR 2026",
   *   title: {
   *     en: "Workshop Title",
   *     ar: "عنوان الورشة",
   *   },
   *   location: {
   *     en: "Venue — City",
   *     ar: "المكان — المدينة",
   *   },
   *   role: {
   *     en: "Speaker / Trainer",
   *     ar: "محاضر / مؤطّر",
   *   },
   *   summary: {
   *     en: "Short 2-3 line overview of what you covered.",
   *     ar: "وصف مختصر من سطرين إلى ثلاثة لمحتوى الورشة.",
   *   },
   *   topics: ["Topic 1", "Topic 2", "Topic 3"],
   *   photos: [
   *     {
   *       src: "/workshops/example-1.jpg",
   *       alt: { en: "Caption in English", ar: "وصف الصورة بالعربية" },
   *     },
   *   ],
   * },
   */
];
