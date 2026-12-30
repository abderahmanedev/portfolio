import type { Language } from "@/context/PreferencesContext";

export interface BilingualText {
  ar: string;
  en: string;
}

export interface SpecRow {
  key: BilingualText;
  value: BilingualText;
  monoValue?: boolean;
}

export interface HighlightItem {
  index: string;
  code: string;
  title: BilingualText;
  description: BilingualText;
  meta: BilingualText;
}

export interface StackColumn {
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  items: {
    label: BilingualText;
    isMono?: boolean;
  }[];
}

export interface JourneyMilestone {
  index: string;
  period: BilingualText;
  tag: BilingualText;
  title: BilingualText;
  description: BilingualText;
}

export interface BriefOption {
  id: string;
  label: BilingualText;
}

export function pickText(text: BilingualText, lang: Language): string {
  return text[lang];
}

export function formatGithubHandle(url: string): string {
  const cleaned = url.trim().replace(/\/+$/, "");
  if (!cleaned) return "";
  return cleaned.replace(/^https?:\/\/(?:www\.)?github\.com\//i, "@");
}

export const siteConfig = {
  brandMark: {
    ar: "جوامع عبد الرحمان",
    en: "Abderrahmane Djouama",
  },
  footerSignature: "by abderrahmane dev",

  identity: {
    name: {
      ar: "جوامع عبد الرحمان",
      en: "Abderrahmane Djouama",
    },
    location: {
      ar: "بسكرة، الجزائر",
      en: "Biskra, Algeria",
    },
    academicMajor: {
      ar: "ليسانس في الآلية (نظام LMD) — كلية العلوم والتكنولوجيا، جامعة محمد خيضر بسكرة",
      en: "Licence (Bachelor's) in Automatic Control (LMD) — Faculty of Science & Technology, Mohamed Khider University of Biskra",
    },
  },

  /**
   * Verified public social channels.
   */
  links: {
    instagram: {
      url: "https://instagram.com/eng_abderrahmane",
      handle: "@eng_abderrahmane",
      label: {
        ar: "إنستغرام",
        en: "Instagram",
      },
      summary: {
        ar: "أكثر من 25 ألف متابع جامعي و+85 منشوراً تعليمياً حول الحياة الجامعية وأدوات الذكاء الاصطناعي العملية.",
        en: "~25K university student followers and 85+ educational posts on campus life & practical AI tools.",
      },
    },
  },

  /**
   * Optional profile links — hidden automatically in UI when empty.
   */
  optional: {
    githubUrl: "https://github.com/abderahmanedev",
    email: "eng.abderahmane.dev@gmail.com",
    cvPath: "",
  },

  nav: {
    about: { ar: "نبذة عني", en: "About" },
    projects: { ar: "المشاريع", en: "Projects" },
    stack: { ar: "المهارات", en: "Stack" },
    journey: { ar: "المسار", en: "Journey" },
    contact: { ar: "تواصل", en: "Contact" },
    menuLabel: { ar: "القائمة", en: "Menu" },
    themeToDark: { ar: "تفعيل الوضع الداكن", en: "Switch to dark mode" },
    themeToLight: { ar: "تفعيل الوضع الفاتح", en: "Switch to light mode" },
    langSwitchLabel: {
      ar: "Switch interface language to English",
      en: "تبديل لغة الواجهة إلى العربية",
    },
  },

  hero: {
    status: {
      ar: "متاح للمشاريع والتعاونات التقنية",
      en: "AVAILABLE FOR PROJECTS & COLLABORATIONS",
    },
    kicker: {
      ar: "جوامع عبد الرحمان // بسكرة، الجزائر",
      en: "Abderrahmane Djouama // Biskra, Algeria",
    },
    headline: {
      ar: "حاصل على ليسانس في الآلية (نظام LMD) • مطوّر تطبيقات وأدوات تقنية",
      en: "Licence (Bachelor's) in Automatic Control (LMD) • Software & Tech Builder",
    },
    valueProposition: {
      ar: "أبني تطبيقات سطح مكتب، مواقع ويب، وأدوات عملية تحل مشاكل حقيقية على الحاسوب. أحب تجربة كل ما هو جديد في البرمجة، تعديلات الألعاب، وتشخيص وإصلاح الهاردوير.",
      en: "I build desktop apps, web tools, and practical utilities that solve real everyday problems. Curious about software, game modding, PC workflow tools, and hands-on hardware troubleshooting.",
    },
    primaryCta: {
      ar: "استكشف المشاريع",
      en: "Explore Projects",
    },
    secondaryCta: {
      ar: "تواصل معي",
      en: "Contact Me",
    },
    cvCta: {
      ar: "السيرة الذاتية",
      en: "Resume / CV",
    },
    specSheetHeader: {
      ar: "بطاقة المواصفات // 00",
      en: "TECHNICAL SPEC // 00",
    },
    specSheetBadge: {
      ar: "ملف تعريفي",
      en: "PROFILE SPEC",
    },
    specRows: [
      {
        key: { ar: "المؤهل", en: "DEGREE" },
        value: {
          ar: "ليسانس في الآلية (نظام LMD)",
          en: "Licence (Bachelor's) in Automatic Control — LMD",
        },
      },
      {
        key: { ar: "الجامعة", en: "UNIVERSITY" },
        value: {
          ar: "كلية العلوم والتكنولوجيا — جامعة محمد خيضر بسكرة",
          en: "Faculty of Science & Technology — Mohamed Khider Univ. of Biskra",
        },
      },
      {
        key: { ar: "المجالات", en: "FOCUS" },
        value: {
          ar: "تطبيقات سطح المكتب والويب، تعديلات الألعاب، صيانة الهاردوير، وأنظمة PLC",
          en: "Desktop & Web Apps, Game Modding, PC Hardware Diagnostics, PLC Control",
        },
      },
      {
        key: { ar: "المجتمع", en: "REACH" },
        value: {
          ar: "+25K متابع (@eng_abderrahmane) · +85 منشوراً تعليمياً",
          en: "~25K followers (@eng_abderrahmane) · 85+ educational posts",
        },
      },
      {
        key: { ar: "المقر", en: "BASE" },
        value: {
          ar: "بسكرة، الجزائر (DZ-07)",
          en: "Biskra, Algeria (DZ-07)",
        },
        monoValue: true,
      },
    ] as SpecRow[],
  },

  highlightsSection: {
    index: "01",
    label: { ar: "نبذة عني", en: "ABOUT" },
    title: {
      ar: "أبني وأتعلّم ما تحتاجه المشكلة — من البرمجيات إلى الهاردوير.",
      en: "Learning & Building What Fits the Problem — Software to Hardware.",
    },
    bioLabel: {
      ar: "نبذة شخصية // PROFILE",
      en: "ABOUT // PROFILE",
    },
    bio: {
      ar: "حصلت على شهادة الليسانس في الآلية (نظام LMD) من كلية العلوم والتكنولوجيا بجامعة محمد خيضر بسكرة، لكن اهتمامي بالتقنية لا يتوقف عند مجال واحد. أحب استكشاف وبناء أي فكرة جديدة أحتاجها أو تلفت انتباهي: من تطوير تطبيقات سطح مكتب لتسهيل العمل الإداري، إلى بناء مواقع ويب وأدوات للحاسوب، إلى تجربة تعديلات وبرمجيات للألعاب، وصولاً إلى فهم الحاسوب من الداخل وتشخيص وإصلاح أعطال الهاردوير. وبجانب البرمجة، أشارك تجاربي الجامعية والتقنية عبر محتوى تعليمي وورشات للطلبة.",
      en: "I hold a Licence (Bachelor's) degree in Automatic Control under the LMD system from the Faculty of Science & Technology, Mohamed Khider University of Biskra. Rather than boxing myself into one narrow niche, I enjoy learning whatever fits the problem—building desktop software for real workflows, web platforms, PC utilities, and game mods, alongside hands-on PC hardware repair and troubleshooting. Outside coding, I share practical university and tech content and lead student workshops.",
    },
    items: [
      {
        index: "01",
        code: "ACAD // BSK-07",
        title: {
          ar: "التكوين الجامعي",
          en: "Academic Track",
        },
        description: {
          ar: "ليسانس في الآلية ضمن نظام LMD في كلية العلوم والتكنولوجيا بجامعة محمد خيضر بسكرة، مع اهتمام بالتحكم الآلي والمنطق الصناعي.",
          en: "Licence (Bachelor's) in Automatic Control under the LMD system at the Faculty of Science & Technology, Mohamed Khider University of Biskra.",
        },
        meta: {
          ar: "جامعة محمد خيضر بسكرة",
          en: "Mohamed Khider Univ. of Biskra",
        },
      },
      {
        index: "02",
        code: "BUILD // GENERALIST",
        title: {
          ar: "تطبيقات، أدوات، وهاردوير",
          en: "Software, Modding & Hardware",
        },
        description: {
          ar: "تطوير تطبيقات سطح مكتب (Python / PySide6)، مواقع ويب، إضافات ومودات Java للألعاب، وفهم الحاسوب من الداخل عبر تشخيص وإصلاح الأعطال.",
          en: "Desktop software (Python / PySide6), web apps, Java game mods & plugins, and hands-on PC hardware diagnostics and repair.",
        },
        meta: {
          ar: "سطح المكتب · ويب · هاردوير",
          en: "Desktop · Web · Hardware",
        },
      },
      {
        index: "03",
        code: "COMM // ~25K",
        title: {
          ar: "المحتوى والجمهور",
          en: "Audience & Content",
        },
        description: {
          ar: "نحو 25 ألف متابع من الطلبة والمهتمين بالتقنية على @eng_abderrahmane عبر أكثر من 85 منشوراً حول الدراسة الجامعية وأدوات الذكاء الاصطناعي العملية.",
          en: "~25K student followers on @eng_abderrahmane across 85+ educational posts on university life and practical AI tools.",
        },
        meta: {
          ar: "@eng_abderrahmane · +85 منشوراً",
          en: "@eng_abderrahmane · 85+ Posts",
        },
      },
      {
        index: "04",
        code: "LEAD // FEB-2026",
        title: {
          ar: "الورشات الطلابية",
          en: "Campus Workshops",
        },
        description: {
          ar: "تأطير وتقديم ورشة PowerPoint حضورية للطلبة في المدرج رقم 3 بكلية العلوم والتكنولوجيا بجامعة بسكرة في فيفري 2026.",
          en: "Led an in-person student PowerPoint workshop in Lecture Hall 3, Faculty of Science & Technology, University of Biskra in Feb 2026.",
        },
        meta: {
          ar: "المدرج 3 · فيفري 2026",
          en: "Lecture Hall 3 · Feb 2026",
        },
      },
    ] as HighlightItem[],
  },

  projectsSection: {
    index: "02",
    label: { ar: "أرشيف المشاريع", en: "PROJECTS ARCHIVE" },
    title: {
      ar: "تطبيقات، أدوات عملية، تجارب ألعاب، ومشاريع تقنية.",
      en: "Software, Practical Tools, Game Modding & Technical Projects.",
    },
    subtitle: {
      ar: "اضغط على أي مشروع لرؤية تفاصيله، صوره، وكيف تم بناؤه.",
      en: "Open any project to see screenshots, context, and how it was built.",
    },
    caseStudyLabels: {
      backToProjects: { ar: "العودة إلى المشاريع", en: "Back to Projects" },
      caseStudyTag: { ar: "تفاصيل المشروع", en: "PROJECT CASE STUDY" },
      challenge: { ar: "التحدي والمشكلة", en: "Problem & Scope" },
      solution: { ar: "كيف تم بناؤه", en: "How It Was Built" },
      overview: { ar: "نظرة تفصيلية على المشروع", en: "Project Overview" },
      highlights: { ar: "أبرز النقاط", en: "Key Highlights" },
      stack: { ar: "الأدوات والتقنيات", en: "Tech Stack" },
      role: { ar: "الدور", en: "Role" },
      year: { ar: "السنة", en: "Year" },
      category: { ar: "التصنيف", en: "Category" },
      liveLink: { ar: "معاينة حية", en: "Live Preview" },
      repoLink: { ar: "الشيفرة المصدرية", en: "Source Repository" },
      prevProject: { ar: "المشروع السابق", en: "Previous Project" },
      nextProject: { ar: "المشروع التالي", en: "Next Project" },
      openCaseStudy: { ar: "عرض التفاصيل", en: "View project" },
      mediaError: {
        ar: "تعذّر تحميل ملف الوسائط من المسار المحدد.",
        en: "Unable to load media asset from the configured path.",
      },
      invalidVideo: {
        ar: "رابط الفيديو غير صالح أو غير مدعوم.",
        en: "Unsupported or invalid video URL.",
      },
    },
  },

  stackSection: {
    index: "03",
    label: { ar: "المهارات والأدوات", en: "TECHNICAL STACK" },
    title: {
      ar: "الأدوات والبيئات التي أعمل بها عملياً.",
      en: "Tools & Systems I Work With.",
    },
    columns: [
      {
        code: "01",
        title: {
          ar: "تطبيقات سطح المكتب والويب",
          en: "Desktop, Web & Utilities",
        },
        subtitle: {
          ar: "برامج حاسوب، مواقع ويب، وقواعد بيانات",
          en: "Desktop Apps, Web Tools & Utilities",
        },
        items: [
          { label: { ar: "Python", en: "Python" }, isMono: true },
          { label: { ar: "PySide6 (Qt)", en: "PySide6 (Qt)" }, isMono: true },
          { label: { ar: "SQLite", en: "SQLite" }, isMono: true },
          { label: { ar: "Next.js / React", en: "Next.js / React" }, isMono: true },
          { label: { ar: "TypeScript", en: "TypeScript" }, isMono: true },
          { label: { ar: "HTML / CSS", en: "HTML / CSS" }, isMono: true },
          { label: { ar: "PyInstaller", en: "PyInstaller" }, isMono: true },
          { label: { ar: "Git & GitHub", en: "Git & GitHub" }, isMono: true },
        ],
      },
      {
        code: "02",
        title: {
          ar: "تعديلات الألعاب والإضافات",
          en: "Game Modding & Plugins",
        },
        subtitle: {
          ar: "خوادم Paper ومودات عميل Fabric",
          en: "Paper Servers & Fabric Client Mods",
        },
        items: [
          { label: { ar: "Java", en: "Java" }, isMono: true },
          { label: { ar: "Paper API", en: "Paper API" }, isMono: true },
          { label: { ar: "Fabric API", en: "Fabric API" }, isMono: true },
          { label: { ar: "Gradle", en: "Gradle" }, isMono: true },
          {
            label: {
              ar: "واجهات مخصصة ورسم داخل اللعبة (Custom UI / Rendering)",
              en: "Custom UI / Rendering",
            },
            isMono: true,
          },
        ],
      },
      {
        code: "03",
        title: {
          ar: "الهاردوير والأنظمة والآلية",
          en: "Hardware, Systems & Automation",
        },
        subtitle: {
          ar: "صيانة الحاسوب، الأنظمة، والتحكم الصناعي",
          en: "PC Repair, OS Troubleshooting & Control",
        },
        items: [
          {
            label: {
              ar: "تشخيص وإصلاح هاردوير الحاسوب (PC Hardware Diagnostics & Repair)",
              en: "PC Hardware Diagnostics & Repair",
            },
          },
          {
            label: {
              ar: "أنظمة Windows وحل الأعطال",
              en: "Windows Systems & Troubleshooting",
            },
          },
          {
            label: {
              ar: "PLC / Ladder Logic",
              en: "PLC / Ladder Logic",
            },
            isMono: true,
          },
          { label: { ar: "Arduino", en: "Arduino" }, isMono: true },
          {
            label: {
              ar: "الآلية والتحكم الصناعي (Industrial Automation)",
              en: "Industrial Automation",
            },
          },
        ],
      },
      {
        code: "04",
        title: {
          ar: "المحتوى التعليمي والورشات",
          en: "Content & Teaching",
        },
        subtitle: {
          ar: "شرح التقنية والتأطير الطلابي",
          en: "Tech Education & Campus Workshops",
        },
        items: [
          {
            label: {
              ar: "صناعة الفيديو التعليمي",
              en: "Educational Video",
            },
          },
          {
            label: {
              ar: "تأطير الورشات الطلابية",
              en: "Student Workshops",
            },
          },
          { label: { ar: "PowerPoint", en: "PowerPoint" }, isMono: true },
          { label: { ar: "Canva", en: "Canva" }, isMono: true },
          { label: { ar: "OBS Studio", en: "OBS Studio" }, isMono: true },
        ],
      },
    ] as StackColumn[],
  },

  journeySection: {
    index: "04",
    label: { ar: "المسار والمحطات", en: "JOURNEY & MILESTONES" },
    title: {
      ar: "خط زمني مختصر للتجربة الأكاديمية والعملية.",
      en: "Key Academic, Technical & Content Milestones.",
    },
    education: {
      sectionLabel: { ar: "التكوين الأكاديمي", en: "Education" },
      title: {
        ar: "ليسانس في الآلية (نظام LMD)",
        en: "Licence (Bachelor's) in Automatic Control — LMD System",
      },
      institution: {
        ar: "كلية العلوم والتكنولوجيا — جامعة محمد خيضر بسكرة",
        en: "Faculty of Science & Technology — University of Mohamed Khider Biskra",
      },
      standing: {
        ar: "المرتبة الثانية في الدفعة",
        en: "Ranked 2nd in Cohort",
      },
      summary: {
        ar: "مسار دراسي بنظام LMD مع التخصص في الآلية بدءاً من السنة الثانية حتى نيل شهادة الليسانس، والتخرج في المرتبة الثانية على مستوى الدفعة.",
        en: "Completed under the LMD system, specializing in Automatic Control from the second year through earning the Licence degree and graduating second in the cohort.",
      },
    },
    milestones: [
      {
        index: "01",
        period: { ar: "المسار الجامعي", en: "UNIVERSITY" },
        tag: { ar: "جامعة محمد خيضر بسكرة", en: "UNIV. OF BISKRA" },
        title: {
          ar: "الالتحاق بتخصص الآلية والإعلام الآلي الصناعي",
          en: "Automatic Control & Industrial Computing Track",
        },
        description: {
          ar: "بداية الدراسة في كلية العلوم والتكنولوجيا بجامعة محمد خيضر بسكرة، مع اهتمام عملي بالتحكم الآلي (PLC)، الدوائر الإلكترونية، والبرمجة.",
          en: "Started studying Automatic Control & Industrial Computing at Mohamed Khider University of Biskra, combining PLC logic and electronics with hands-on software.",
        },
      },
      {
        index: "02",
        period: { ar: "البرمجة والهاردوير", en: "BUILDING" },
        tag: { ar: "PYTHON · JAVA · HARDWARE", en: "PYTHON · JAVA · HARDWARE" },
        title: {
          ar: "تجربة الأدوات البرمجية، تعديلات الألعاب، وصيانة الحاسوب",
          en: "Python Tools, Game Modding & PC Hardware Troubleshooting",
        },
        description: {
          ar: "تطوير أدوات سطح مكتب بلغة بايثون وSQLite، وبناء إضافات Paper ومودات Fabric للألعاب بلغة Java، إلى جانب فك وتشخيص وإصلاح أعطال الهاردوير وأنظمة Windows.",
          en: "Built Python and SQLite utilities, Java plugins and Fabric mods, and worked hands-on with PC hardware diagnostics, repair, and Windows troubleshooting.",
        },
      },
      {
        index: "03",
        period: { ar: "المحتوى والطلبة", en: "COMMUNITY" },
        tag: { ar: "~25K متابع · +85 منشوراً", en: "~25K FOLLOWERS · 85+ POSTS" },
        title: {
          ar: "نمو صفحة @eng_abderrahmane للطلبة الجامعيين",
          en: "Growing @eng_abderrahmane for University Students",
        },
        description: {
          ar: "مشاركة أكثر من 85 منشوراً تعليمياً عملياً للطلبة حول الدراسة الجامعية وأدوات الذكاء الاصطناعي عبر إنستغرام وصولاً إلى نحو 25 ألف متابع.",
          en: "Shared 85+ practical posts on university workflows and useful AI tools on Instagram, growing an audience of ~25K followers.",
        },
      },
      {
        index: "04",
        period: { ar: "فيفري 2026", en: "FEB 2026" },
        tag: { ar: "المدرج رقم 3 · بسكرة", en: "LECTURE HALL 3 · BISKRA" },
        title: {
          ar: "تقديم ورشة تدريبية للطلبة في PowerPoint",
          en: "Campus PowerPoint Training Workshop",
        },
        description: {
          ar: "تقديم ورشة حضورية للطلبة في المدرج رقم 3 بكلية العلوم والتكنولوجيا بجامعة بسكرة حول بناء العروض التقديمية بوضوح وتنظيم.",
          en: "Delivered an in-person PowerPoint workshop for students at Lecture Hall 3, Faculty of Science & Technology, focusing on clear slide structure.",
        },
      },
      {
        index: "05",
        period: { ar: "2026", en: "2026" },
        tag: { ar: "WEB · LAN + ONLINE", en: "WEB · LAN + ONLINE" },
        title: {
          ar: "إطلاق منصة المسابقات PY-CHALLENGE 2026",
          en: "Building PY-CHALLENGE 2026 Platform",
        },
        description: {
          ar: "تطوير تطبيق ويب لإدارة مسابقات البرمجة بوضعَي الشبكة المحلية (LAN) والإنترنت، مع شاشة عرض مباشرة للقاعات (tv.html) ونشر على Vercel.",
          en: "Built a coding competition web app with both LAN and online modes, a live projector view (tv.html), and Vercel deployment.",
        },
      },
      {
        index: "06",
        period: { ar: "2026", en: "2026" },
        tag: { ar: "PYTHON · PYSIDE6 · SQLITE", en: "PYTHON · PYSIDE6 · SQLITE" },
        title: {
          ar: "تطوير تطبيقات سطح مكتب وأدوات عملية بـ Python وPySide6",
          en: "Building Desktop Software & Practical Tools",
        },
        description: {
          ar: "تطوير تطبيقات سطح مكتب مستقلة على Windows باستخدام Python وPySide6 وSQLite لتسهيل المهام اليومية وإدارة البيانات المحلية دون تعقيد.",
          en: "Developing standalone Windows desktop software and practical tools using Python, PySide6, and SQLite—focused on clear interfaces and reliable local data workflows.",
        },
      },
    ] as JourneyMilestone[],
    workshops: {
      label: { ar: "الورشات واللقاءات", en: "WORKSHOPS & TALKS" },
      title: {
        ar: "ورشات تدريبية وجلسات تطبيقية داخل الجامعة.",
        en: "University Workshops & Training Sessions.",
      },
      photoPlaceholder: {
        ar: "أضف الصورة في",
        en: "Add photo at",
      },
      openPhoto: { ar: "معاينة الصورة", en: "View photo" },
      closeLightbox: { ar: "إغلاق", en: "Close" },
      prevPhoto: { ar: "الصورة السابقة", en: "Previous photo" },
      nextPhoto: { ar: "الصورة التالية", en: "Next photo" },
      coverageLink: {
        ar: "التغطية الرسمية للكلية",
        en: "Official Faculty Coverage",
      },
    },
  },

  contactSection: {
    index: "05",
    label: { ar: "التواصل المباشر", en: "DIRECT CONTACT" },
    title: {
      ar: "لنتواصل أو نبني مشروعاً عملياً معاً.",
      en: "Get in Touch or Build Something Practical.",
    },
    subtitle: {
      ar: "متاح للتعاون في تطوير تطبيقات سطح المكتب والويب، الأدوات البرمجية، تعديلات الألعاب، استشارات الهاردوير، أو الورشات الطلابية.",
      en: "Open for desktop & web software, practical PC utilities, game mods, hardware troubleshooting, or student workshops.",
    },
    verifiedTitle: {
      ar: "القنوات الرسمية الموثقة",
      en: "VERIFIED DIRECT CHANNELS",
    },
    openChannel: {
      ar: "فتح الحساب",
      en: "Open Channel",
    },
    emailLabel: { ar: "البريد الإلكتروني", en: "Email" },
    githubLabel: { ar: "جيت هاب", en: "GitHub" },
    githubSummary: {
      ar: "مستودعات الشيفرة المصدرية، تطبيقات بايثون والويب، الأدوات، ومشاريع تعديل الألعاب.",
      en: "Source repositories, desktop & web tools, utilities, and game modding code.",
    },
    briefBuilder: {
      header: { ar: "مولّد ملخص الرسالة السريع", en: "QUICK PROJECT BRIEF" },
      helperText: {
        ar: "اختر نوع الطلب وأضف ملاحظتك لنسخ رسالة جاهزة للإرسال مباشرة عبر إنستغرام أو البريد الإلكتروني.",
        en: "Select a topic and add a short note to copy a ready-to-send message for Instagram DM or email.",
      },
      typeLabel: { ar: "نوع الطلب", en: "Topic" },
      nameLabel: { ar: "الاسم أو الجهة (اختياري)", en: "Name or Organization (Optional)" },
      namePlaceholder: { ar: "مثال: محمد / نادي علمي", en: "e.g., Karim / Student Club" },
      noteLabel: { ar: "تفاصيل مختصرة", en: "Short Note" },
      notePlaceholder: {
        ar: "اشرح باختصار ما تحتاجه أو الفكرة...",
        en: "Briefly describe what you need or want to collaborate on...",
      },
      previewLabel: { ar: "الرسالة الجاهزة", en: "READY-TO-SEND PREVIEW" },
      copyButton: { ar: "نسخ الرسالة", en: "Copy Brief" },
      copiedButton: { ar: "تم النسخ", en: "Copied" },
      sendViaIg: { ar: "إرسال عبر إنستغرام", en: "DM on Instagram" },
      sendViaEmail: { ar: "إرسال عبر البريد", en: "Send via Email" },
      types: [
        {
          id: "software",
          label: { ar: "تطبيق سطح مكتب أو ويب", en: "Desktop / Web App" },
        },
        {
          id: "automation",
          label: { ar: "أداة برمجية أو أتمتة", en: "Python Tool / Automation" },
        },
        {
          id: "modding",
          label: { ar: "تعديل ألعاب / إضافة", en: "Game Mod / Plugin" },
        },
        {
          id: "collab",
          label: { ar: "هاردوير، تعاون، أو ورشة", en: "Hardware / Collab / Workshop" },
        },
      ] as BriefOption[],
    },
  },
} as const;
