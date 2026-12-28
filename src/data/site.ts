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
    name: string;
    detail: BilingualText;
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
  brandMark: "ABDERRAHMANE",
  footerSignature: "by abderrahmane dev",

  identity: {
    name: {
      ar: "المهندس عبد الرحمان",
      en: "Eng Abderrahmane",
    },
    location: {
      ar: "بسكرة، الجزائر",
      en: "Biskra, Algeria",
    },
    academicMajor: {
      ar: "طالب آلية وإعلام آلي صناعي — كلية العلوم والتكنولوجيا، جامعة محمد خيضر بسكرة",
      en: "Automation & Industrial Computing Student — Faculty of Science & Technology, Mohamed Khider University of Biskra",
    },
  },

  /**
   * Verified public social channels.
   * Only verified profiles are listed here.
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
   * Optional profile links — left empty by default.
   * Populate any field below (e.g., "mailto:...", "https://github.com/...", "/cv.pdf")
   * and its corresponding UI action will appear automatically without dead links.
   */
  optional: {
    githubUrl: "https://github.com/abderahmanedev", // Optional: e.g. "https://github.com/username"
    email: "eng.abderahmane.dev@gmail.com", // Optional: e.g. "contact@domain.com"
    cvPath: "", // Optional: place file in public/ and set e.g. "/abderrahmane-cv.pdf"
  },

  nav: {
    about: { ar: "المرتكزات", en: "About" },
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
      ar: "المهندس عبد الرحمان // بسكرة، الجزائر",
      en: "ENG ABDERRAHMANE // BISKRA, ALGERIA",
    },
    headline: {
      ar: "نُظم أتمتة صناعية، هندسة برمجيات، ومحتوى تقني يخدم الطلبة.",
      en: "Industrial Automation, Software Engineering & Practical Tech Content.",
    },
    valueProposition: {
      ar: "طالب آلية وإعلام آلي صناعي — كلية العلوم والتكنولوجيا، جامعة محمد خيضر بسكرة. أصمم تطبيقات الويب التفاعلية، أدوات الأتمتة بلغة بايثون، وإضافات ومودات ماينكرافت بلغة Java، إلى جانب تقديم محتوى وورشات تقنية لجمهور يتجاوز 25 ألف متابع.",
      en: "Automation & Industrial Computing student at the Faculty of Science & Technology, Mohamed Khider University of Biskra. I build full-stack web applications, Python automation tools, Java Minecraft plugins & mods, and educational tech content reaching ~25K followers.",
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
      ar: "ملف تعريفي موثّق",
      en: "VERIFIED PROFILE",
    },
    specRows: [
      {
        key: { ar: "التخصص", en: "FIELD" },
        value: {
          ar: "آلية وإعلام آلي صناعي",
          en: "Automation & Industrial Computing",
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
        key: { ar: "التركيز", en: "FOCUS" },
        value: {
          ar: "تطبيقات الويب، أتمتة بايثون، إضافات ومودات Java، أنظمة PLC",
          en: "Full-Stack Web, Python Automation, Java (Paper/Fabric), PLC Control",
        },
      },
      {
        key: { ar: "الوصول", en: "REACH" },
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
    label: { ar: "المرتكزات الأساسية", en: "CORE PILLARS" },
    title: {
      ar: "تقاطع الهندسة الصناعية، تطوير البرمجيات، والتوجيه الجامعي.",
      en: "Where Industrial Automation Meets Software Systems & Student Impact.",
    },
    items: [
      {
        index: "01",
        code: "ACAD // BSK-07",
        title: {
          ar: "المسار الأكاديمي",
          en: "Academic Track",
        },
        description: {
          ar: "طالب آلية وإعلام آلي صناعي — كلية العلوم والتكنولوجيا، جامعة محمد خيضر بسكرة. دراسة منظومات التحكم الصناعي، المبرمجات المنطقية، والنمذجة الرقمية.",
          en: "Automation & Industrial Computing student at the Faculty of Science & Technology, University of Mohamed Khider Biskra — focused on control logic and industrial computing.",
        },
        meta: {
          ar: "جامعة محمد خيضر بسكرة",
          en: "Mohamed Khider Univ. of Biskra",
        },
      },
      {
        index: "02",
        code: "SYS // FULL-STACK",
        title: {
          ar: "البرمجيات والأنظمة",
          en: "Software & Systems",
        },
        description: {
          ar: "تطوير منصات الويب التفاعلية، أدوات الأتمتة متعددة الخيوط بلغة بايثون، وإضافات ومودات ماينكرافت بلغة Java.",
          en: "Engineering web applications, multi-threaded Python automation tools, and Java plugins & mods for Paper and Fabric.",
        },
        meta: {
          ar: "ويب · بايثون · Java",
          en: "Web · Python · Java",
        },
      },
      {
        index: "03",
        code: "COMM // ~25K",
        title: {
          ar: "الجمهور والتأثير",
          en: "Audience & Impact",
        },
        description: {
          ar: "مجتمع يضم نحو 25 ألف طالب جامعي على حساب @eng_abderrahmane عبر أكثر من 85 منشوراً تعليمياً حول الحياة الجامعية وأدوات الذكاء الاصطناعي العملية.",
          en: "~25K university student followers on @eng_abderrahmane across 85+ educational posts on campus life & practical AI tools.",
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
          ar: "الورشات والقيادة الطلابية",
          en: "Workshop & Leadership",
        },
        description: {
          ar: "تقديم ورشة تدريبية حضورية للطلبة حول تصميم العروض التقديمية الاحترافية بـ PowerPoint داخل المدرج رقم 3 بكلية العلوم والتكنولوجيا — فيفري 2026.",
          en: "Delivered an in-person student PowerPoint training workshop in Lecture Hall 3, Faculty of Science & Technology, University of Mohamed Khider Biskra — Feb 2026.",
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
      ar: "نماذج مختارة من الأنظمة البرمجية، الإضافات، والنماذج الهندسية.",
      en: "Selected Web Platforms, Minecraft Engineering, Automation & Content.",
    },
    subtitle: {
      ar: "اضغط على أي بطاقة لاستعراض تفاصيل المشكلة، البنية التقنية، وأبرز النتائج.",
      en: "Select any dossier card to inspect problem scope, architecture breakdown, and technical highlights.",
    },
    modalLabels: {
      challenge: { ar: "التحدي والمشكلة", en: "Problem & Scope" },
      solution: { ar: "الحل والهندسة التقنية", en: "Architecture & Solution" },
      highlights: { ar: "أبرز النقاط التقنية", en: "Key Highlights" },
      stack: { ar: "المكونات والتقنيات", en: "Technical Stack" },
      role: { ar: "الدور", en: "Role" },
      year: { ar: "السنة", en: "Year" },
      category: { ar: "التصنيف", en: "Category" },
      liveLink: { ar: "معاينة حية", en: "Live Preview" },
      repoLink: { ar: "الشيفرة المصدرية", en: "Source Repository" },
      close: { ar: "إغلاق", en: "Close" },
      prev: { ar: "السابق", en: "Previous" },
      next: { ar: "التالي", en: "Next" },
      inspect: { ar: "استعراض التفاصيل", en: "Inspect dossier" },
      screenshotPending: {
        ar: "مخطط تقني قياسي",
        en: "TECHNICAL SPEC PLATE",
      },
    },
  },

  stackSection: {
    index: "03",
    label: { ar: "مصفوفة التقنيات", en: "TECHNICAL STACK MATRIX" },
    title: {
      ar: "الأدوات والبيئات التي أعمل بها يومياً.",
      en: "Core Engineering & Production Stack.",
    },
    columns: [
      {
        code: "01",
        title: { ar: "البرمجيات، الويب وسطح المكتب", en: "Software, Web & Desktop" },
        subtitle: {
          ar: "تطبيقات ويب وسطح مكتب، أتمتة، وقواعد بيانات",
          en: "Web Apps, Desktop Systems & Automation",
        },
        items: [
          {
            name: "Next.js / React / TypeScript",
            detail: {
              ar: "واجهات حديثة ثنائية اللغة وتطبيقات ويب سريعة النشر على Vercel",
              en: "App Router bilingual interfaces & production Vercel web apps",
            },
          },
          {
            name: "Python / PySide6 (Qt) / QPainter",
            detail: {
              ar: "تطبيقات سطح مكتب مستقلة، رسم شعاعي للمستندات، وJinja2 وpython-docx/lxml",
              en: "Desktop GUIs, millimeter vector rendering, Jinja2 & python-docx/lxml",
            },
          },
          {
            name: "SQLite / pytest / PyInstaller",
            detail: {
              ar: "مخططات بيانات مطبّعة، اختبارات آلية، وتحزيم تنفيذيات مستقلة (.exe)",
              en: "Normalized schemas, multi-phase test suites & standalone .exe builds",
            },
          },
          {
            name: "Node.js / Tailwind CSS / LAN Sync",
            detail: {
              ar: "منصات مسابقات محلية وعبر الشبكة مع شاشات عرض مباشرة وأنظمة RTL/LTR",
              en: "LAN/online backends, live TV screens & structured RTL/LTR styling",
            },
          },
        ],
      },
      {
        code: "02",
        title: { ar: "جافا وماينكرافت", en: "Java & Minecraft" },
        subtitle: {
          ar: "خوادم Paper ومودات Fabric",
          en: "Paper Server Plugins & Fabric Mods",
        },
        items: [
          {
            name: "Java (Paper / Spigot API)",
            detail: {
              ar: "إضافات خفيفة ومنخفضة الاستهلاك للخوادم متعددة اللاعبين",
              en: "Low-overhead multiplayer plugins (LiteNPC, BrandHUD)",
            },
          },
          {
            name: "Anti-Cheat & Heuristics",
            detail: {
              ar: "محركات تحليل سلوكي تحفظ أداء الخادم واستقرار TPS",
              en: "Server-friendly anti-xray heuristic engines (AutoXrayShield)",
            },
          },
          {
            name: "Fabric Modding Toolchain",
            detail: {
              ar: "مودات عميل متقدمة: خرائط، فهرسة تخزين، وبناء هولوغرافي",
              en: "Client mods: Holobuild, ChestMemory, SafeZoneMap",
            },
          },
          {
            name: "Gradle / Packet & HUD Rendering",
            detail: {
              ar: "هندسة رسومات الواجهة داخل اللعبة وإدارة البيانات",
              en: "Custom HUD overlays, spatial selection & world indexing",
            },
          },
        ],
      },
      {
        code: "03",
        title: { ar: "الأتمتة والعتاد", en: "Automation & Hardware" },
        subtitle: {
          ar: "تحكم صناعي ومحاكاة إلكترونية",
          en: "Industrial Control & Embedded Prototypes",
        },
        items: [
          {
            name: "PLC Logic & Control",
            detail: {
              ar: "برمجة أنظمة إشارات المرور المعتمدة على الحساسات والمؤقتات",
              en: "Sensor-based PLC traffic light control & sequence logic",
            },
          },
          {
            name: "Arduino / Tinkercad Circuits",
            detail: {
              ar: "نمذجة الدوائر المدمجة واختبار الحساسات قبل التنفيذ الفعلي",
              en: "Circuit simulation, pin mapping & embedded prototyping",
            },
          },
          {
            name: "System Architecture & CAD Concepts",
            detail: {
              ar: "تصميم مفاهيمي أولي لمنظومة طائرة مسيّرة أحادية",
              en: "Single-drone concept design & electromechanical layout",
            },
          },
          {
            name: "Industrial Computing Foundations",
            detail: {
              ar: "تحويل المنطق التحكمي إلى برمجيات موثوقة وقابلة للاختبار",
              en: "Bridging industrial automation logic with software diagnostics",
            },
          },
        ],
      },
      {
        code: "04",
        title: { ar: "المحتوى والتصميم", en: "Content & Design" },
        subtitle: {
          ar: "نشر المعرفة والورشات التفاعلية",
          en: "Tech Education, Visuals & Workshops",
        },
        items: [
          {
            name: "Educational Reels & Carousels",
            detail: {
              ar: "أكثر من 85 منشوراً تعليمياً للطلبة حول الذكاء الاصطناعي والدراسة",
              en: "85+ structured posts on campus life & practical AI tools",
            },
          },
          {
            name: "Practical AI & Study Workflows",
            detail: {
              ar: "شروحات تطبيقية لأدوات الذكاء الاصطناعي وتنظيم الدراسة الجامعية",
              en: "Actionable guides on practical AI tools and university study workflows",
            },
          },
          {
            name: "PowerPoint & Presentation Design",
            detail: {
              ar: "إعداد وتقديم ورشات تدريبية للطلبة داخل الجامعة",
              en: "Campus workshop delivery & visual deck structuring",
            },
          },
          {
            name: "Editorial UI & Typography",
            detail: {
              ar: "تصميم واجهات نظيفة ثنائية اللغة متوافقة مع معايير الويب",
              en: "Clean Swiss-editorial layouts with bilingual RTL/LTR clarity",
            },
          },
        ],
      },
    ] as StackColumn[],
  },

  journeySection: {
    index: "04",
    label: { ar: "المسار والمحطات", en: "JOURNEY & MILESTONES" },
    title: {
      ar: "خط زمني موجز للتجربة الأكاديمية والهندسية.",
      en: "Key Academic, Engineering & Creator Milestones.",
    },
    milestones: [
      {
        index: "01",
        period: { ar: "المسار الجامعي", en: "UNIVERSITY" },
        tag: { ar: "جامعة محمد خيضر بسكرة", en: "UNIV. OF BISKRA" },
        title: {
          ar: "الالتحاق بتخصص الآلية والإعلام الآلي الصناعي",
          en: "Automation & Industrial Computing Track",
        },
        description: {
          ar: "بداية التكوين الجامعي في كلية العلوم والتكنولوجيا بجامعة محمد خيضر بسكرة، مع تركيز تطبيقي على التحكم المنطقي المبرمج (PLC) والأنظمة المدمجة والبرمجة الصناعية.",
          en: "Pursuing Automation & Industrial Computing at the Faculty of Science & Technology, Mohamed Khider University of Biskra — connecting PLC control with embedded prototyping.",
        },
      },
      {
        index: "02",
        period: { ar: "الأتمتة والأنظمة", en: "SYSTEMS" },
        tag: { ar: "JAVA · PYTHON · PLC", en: "JAVA · PYTHON · PLC" },
        title: {
          ar: "بناء منظومة إضافات ومودات ماينكرافت وأدوات بايثون",
          en: "Java Minecraft Suite & Python Automation Tools",
        },
        description: {
          ar: "تطوير سلسلة إضافات Paper (LiteNPC، AutoXrayShield، BrandHUD) ومودات Fabric (Holobuild، ChestMemory، SafeZoneMap)، بالتوازي مع أدوات أتمتة بلغة بايثون مدعومة بـ SQLite.",
          en: "Engineered Paper plugins (LiteNPC, AutoXrayShield, BrandHUD), Fabric mods (Holobuild, ChestMemory, SafeZoneMap), and multi-threaded Python utilities backed by SQLite.",
        },
      },
      {
        index: "03",
        period: { ar: "المجتمع والمحتوى", en: "COMMUNITY" },
        tag: { ar: "~25K متابع · +85 منشوراً", en: "~25K FOLLOWERS · 85+ POSTS" },
        title: {
          ar: "نمو منصة @eng_abderrahmane وخدمة المجتمع الطلابي",
          en: "Growing the @eng_abderrahmane Student Community",
        },
        description: {
          ar: "مشاركة أكثر من 85 محتوى تعليمياً عملياً للطلبة الجامعيين حول الحياة الأكاديمية وأدوات الذكاء الاصطناعي عبر إنستغرام وصولاً إلى نحو 25 ألف متابع.",
          en: "Grew an audience of ~25K university students on Instagram through 85+ educational posts on campus workflows and practical AI tools.",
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
          ar: "تأطير وتقديم ورشة تطبيقية للطلبة في المدرج رقم 3 بكلية العلوم والتكنولوجيا بجامعة محمد خيضر بسكرة حول بناء العروض التقنية والأكاديمية الواضحة.",
          en: "Delivered a practical PowerPoint workshop for students at Lecture Hall 3, Faculty of Science & Technology — focusing on clarity, slide hierarchy, and technical storytelling.",
        },
      },
      {
        index: "05",
        period: { ar: "2026", en: "2026" },
        tag: { ar: "FULL-STACK · VERCEL", en: "FULL-STACK · VERCEL" },
        title: {
          ar: "إطلاق منصة المسابقات PY-CHALLENGE 2026",
          en: "Shipping PY-CHALLENGE 2026 Platform",
        },
        description: {
          ar: "تطوير وإطلاق تطبيق ويب متكامل لإدارة المسابقات البرمجية بوضعَي الشبكة المحلية (LAN) والإنترنت، مع شاشة عرض مباشرة للقاعات (tv.html) ونشر على Vercel.",
          en: "Built and deployed a full-stack coding competition platform featuring dual LAN & online modes, a dedicated live scoreboard TV display (tv.html), and Vercel deployment.",
        },
      },
      {
        index: "06",
        period: { ar: "2026", en: "2026" },
        tag: { ar: "PYTHON · PYSIDE6 · SQLITE", en: "PYTHON · PYSIDE6 · SQLITE" },
        title: {
          ar: "تطوير نظام SEES Modern للمداولات والوثائق الجامعية",
          en: "Engineering SEES Modern (LMD Deliberation & Document Suite)",
        },
        description: {
          ar: "تحديث نظام SEES V3 القديم إلى تطبيق سطح مكتب مستقل (SEES_Modern.exe) بـ Python وPySide6 وSQLite مع ترحيل قواعد .mdb، محرك مداولات LMD مختبر عبر pytest، ورسم QPainter وJinja2 وتصدير PROGRES بصيغتي Word وPDF عبر python-docx وlxml وPyInstaller.",
          en: "Modernized legacy SEES V3 (.mdb) into a standalone executable (SEES_Modern.exe) using Python, PySide6, SQLite, pytest-verified LMD deliberation, millimeter-exact QPainter rendering, Jinja2 templates, and PROGRES Word/PDF exports via python-docx, lxml, and PyInstaller.",
        },
      },
    ] as JourneyMilestone[],
  },

  contactSection: {
    index: "05",
    label: { ar: "التواصل المباشر", en: "DIRECT CONTACT" },
    title: {
      ar: "لنبنِ شيئاً عملياً وقابلاً للتشغيل.",
      en: "Start a Project or Technical Collaboration.",
    },
    subtitle: {
      ar: "متاح للتعاون في تطوير تطبيقات الويب، أدوات الأتمتة بلغة بايثون، إضافات ماينكرافت، أو الورشات الطلابية والتقنية.",
      en: "Open for web applications, Python automation tools, Minecraft Java plugins/mods, and educational collaborations.",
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
      ar: "مستودعات الشيفرة المصدرية، المشاريع البرمجية، وإضافات وأدوات التطوير.",
      en: "Open-source repositories, software systems, Minecraft dev tools, and experiments.",
    },
    briefBuilder: {
      header: { ar: "مولّد ملخص المشروع السريع", en: "QUICK PROJECT BRIEF" },
      helperText: {
        ar: "اختر نوع الطلب وأضف ملاحظتك لنسخ رسالة منظمة جاهزة للإرسال مباشرة عبر إنستغرام أو البريد الإلكتروني.",
        en: "Select a track and add a brief note to copy a clean, ready-to-send message for Instagram DM or email.",
      },
      typeLabel: { ar: "نوع المشروع", en: "Project Type" },
      nameLabel: { ar: "الاسم أو الجهة (اختياري)", en: "Name or Organization (Optional)" },
      namePlaceholder: { ar: "مثال: محمد / نادي علمي", en: "e.g., Karim / Student Club" },
      noteLabel: { ar: "تفاصيل مختصرة", en: "Short Note" },
      notePlaceholder: {
        ar: "اذكر الفكرة أو الهدف والمدة المتوقعة...",
        en: "Describe the goal, core features, or timeline...",
      },
      previewLabel: { ar: "الرسالة الجاهزة", en: "READY-TO-SEND PREVIEW" },
      copyButton: { ar: "نسخ الرسالة", en: "Copy Brief" },
      copiedButton: { ar: "تم النسخ", en: "Copied" },
      sendViaIg: { ar: "إرسال عبر إنستغرام", en: "DM on Instagram" },
      sendViaEmail: { ar: "إرسال عبر البريد", en: "Send via Email" },
      types: [
        {
          id: "web",
          label: { ar: "تطبيق ويب", en: "Web App" },
        },
        {
          id: "automation",
          label: { ar: "أداة أتمتة بايثون", en: "Python Automation" },
        },
        {
          id: "minecraft",
          label: { ar: "إضافة / مود ماينكرافت", en: "Minecraft Plugin / Mod" },
        },
        {
          id: "collab",
          label: { ar: "تعاون تقني أو ورشة", en: "Collaboration / Workshop" },
        },
      ] as BriefOption[],
    },
  },
} as const;
