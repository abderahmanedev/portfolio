import type { BilingualText } from "@/data/site";

export type ProjectCategory = "web-python" | "minecraft";

export type CaseStudyBlock =
  | { type: "text"; heading?: BilingualText; body: BilingualText }
  | { type: "image"; src: string; caption?: BilingualText }
  | {
    type: "video";
    youtubeUrl?: string;
    src?: string;
    caption?: BilingualText;
  };

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  category: ProjectCategory;
  year: string;
  metaTag: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  fullDescription?: BilingualText;
  role: BilingualText;
  stack: string[];
  problem: BilingualText;
  solution: BilingualText;
  highlights: {
    ar: string[];
    en: string[];
  };
  /**
   * Optional modular case study stream rendered sequentially on `/projects/[slug]`.
   * Add `{ type: "text" }`, `{ type: "image" }`, or `{ type: "video" }` blocks below.
   */
  caseStudy?: CaseStudyBlock[];
  /**
   * Optional local screenshot path placed inside `public/projects/`,
   * e.g., "/projects/py-challenge.png".
   * Leave empty or undefined to render the typographic technical cover.
   */
  image?: string;
  imageAlt?: BilingualText;
  /** Optional external links; hidden automatically when empty. */
  liveUrl?: string;
  repoUrl?: string;
}

export interface ProjectCategoryFilter {
  id: "all" | ProjectCategory;
  label: BilingualText;
}

export const projectCategories: ProjectCategoryFilter[] = [
  {
    id: "all",
    label: { ar: "الكل", en: "All" },
  },
  {
    id: "web-python",
    label: { ar: "تطبيقات وويب", en: "Apps & Web" },
  },
  {
    id: "minecraft",
    label: { ar: "تعديلات الألعاب", en: "Game Modding" },
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "sees-modern",
    slug: "sees-modern",
    index: "01",
    category: "web-python",
    year: "2026",
    metaTag: {
      ar: "تطبيق سطح مكتب // LMD + PySide6",
      en: "DESKTOP SYSTEM // LMD + PYSIDE6",
    },
    title: {
      ar: "SEES Modern — تحديث نظام المداولات والوثائق الجامعية (LMD)",
      en: "SEES Modern — LMD University Deliberation & Academic Document System",
    },
    summary: {
      ar: "تطبيق سطح مكتب مستقل ثنائي اللغة بـ Python وPySide6 وSQLite لتحديث نظام SEES V3 القديم، مع محرك مداولات LMD وتوليد كشوف النقاط الرسمية ونموذج PROGRES بصيغتي Word وPDF.",
      en: "Standalone bilingual desktop app built with Python, PySide6, and SQLite modernizing legacy SEES V3 (.mdb), featuring an LMD deliberation engine and official/PROGRES transcript generation (Word & PDF).",
    },
    role: {
      ar: "مهندس ومطوّر النظام بالكامل (Desktop Software Engineer)",
      en: "Sole Software Engineer & Architect",
    },
    stack: [
      "Python",
      "PySide6",
      "SQLite",
      "QPainter",
      "Jinja2",
      "python-docx",
      "lxml",
      "pytest",
      "PyInstaller",
    ],
    problem: {
      ar: "الاعتماد على المنظومة القديمة (SEES V3 / VB5 وAccess 97 بصيغة .mdb) يفرض قيوداً في التوافقية والحجم وسلامة البيانات، مع الحاجة إلى عزل صارم بين Historique وRésultats عبر أطوار الليسانس (L1–L3) والماستر (M1–M2) وإصدار وثائق رسمية ونماذج PROGRES بدقة طباعية عالية دون اتصال بالإنترنت.",
      en: "Relying on the legacy administration stack (SEES V3 / VB5 & Access 97 .mdb databases) created compatibility, footprint, and maintenance bottlenecks while requiring strict isolation of Historique and Résultats across Licence (L1–L3) and Master (M1–M2) cohorts plus print-exact offline transcript exports.",
    },
    solution: {
      ar: "مشروع هندسي متكامل لتحديث نظام تسيير المداولات الجامعية القديم (SEES V3 / VB5 & Access 97) إلى تطبيق سطح مكتب مستقل (SEES_Modern.exe). يشمل ترحيلاً كاملاً لقواعد بيانات .mdb إلى مخطط SQLite مطبّع بتقليص حجم يقارب 98% ودون فقدان أي بيانات، مع محرك مداولات وترتيب حسب الاستحقاق (MGC) بنظام LMD مختبر عبر pytest، وفصل دقيق لأطوار وسنوات الليسانس (L1–L3) والماستر (M1–M2) بين Historique وRésultats. يضم محرك تقارير متقدم يجمع قوالب Jinja2 الرسمية (Certificat de Scolarité بشعار جامعة بسكرة)، ورسماً شعاعياً بالمليمتر عبر QPainter لكشف النقاط التقليدي، ومحوّل كشوف نقاط بنمط PROGRES (FR/EN) باستنساخ قالب Word الرسمي وتصدير .docx و.pdf مع مترجم أكاديمي Offline وتاريخ إصدار ديناميكي.",
      en: "End-to-end modernization of a legacy Algerian university administration system (SEES V3 / VB5 & Access 97) into a standalone executable (SEES_Modern.exe). Migrates legacy .mdb dossiers into a normalized SQLite schema (~98% size reduction, zero data loss), implements LMD deliberation and merit ranking (MGC) verified with pytest, and strictly isolates historical and active semesters across Licence (L1–L3) and Master (M1–M2) cohorts. Reporting combines Jinja2/QtPrintSupport official templates (borderless Certificat de Scolarité with bundled University of Biskra logo), millimeter-exact QPainter vector rendering for A4 landscape transcripts, and a template-cloning PROGRES converter (FR/EN) exporting .docx and .pdf with an offline academic course translator and dynamic issue dates.",
    },
    highlights: {
      ar: [
        "ترحيل قواعد بيانات Access 97 (.mdb) إلى SQLite بتقليص حجم ~98% ودون فقدان بيانات.",
        "محرك مداولات وترتيب LMD (المعدلات، التعويض، الأرصدة، MGC) موثّق باختبارات pytest.",
        "رسم شعاعي دقيق بالمليمتر عبر QPainter لكشوف النقاط عبر كامل المسار (S1–S6 للّيسانس وS1–S4 للماستر).",
        "محوّل كشوف نقاط بنمط PROGRES (FR/EN) يصدر Word وPDF مع مترجم مقاييس أكاديمي دون إنترنت.",
        "تحزيم كامل في ملف تنفيذي مستقل (SEES_Modern.exe) بواجهة ثنائية اللغة (العربية والفرنسية).",
      ],
      en: [
        "Migrated legacy Access 97 (.mdb) databases to normalized SQLite with ~98% size reduction and 0% data loss.",
        "Built an LMD deliberation & merit ranking (MGC) engine validated across 4-phase pytest test suites.",
        "Engineered millimeter-exact QPainter vector rendering for multi-year transcripts (L1–L3 and M1–M2).",
        "Developed a PROGRES template-cloning converter (FR/EN) exporting .docx & .pdf with an offline course translator.",
        "Packaged into a self-contained Windows executable (SEES_Modern.exe) with bilingual FR (LTR) / AR (RTL) UI.",
      ],
    },
    image: "/projects/sees-modern.jpg",
    liveUrl: "",
    repoUrl: "",
    caseStudy: [
      {
        type: "text",
        heading: {
          ar: "لماذا بنيت هذا البرنامج؟",
          en: "Why I Built This",
        },
        body: {
          ar: "كان البرنامج القديم في الإدارة يعمل على حواسيب Windows XP وWindows 7 فقط، لكن مع وصول أجهزة جديدة بنظامي Windows 10 و11 توقّف عن العمل تماماً عند نقله إليها، عدا عن تعقيد واجهته. لذلك بنيت بديلاً حديثاً يحافظ على نفس المضمون والوثائق الرسمية للنظام القديم، لكن بواجهة أبسط بكثير يفهمها أي موظف جديد خلال دقائق.",
          en: "The old program at the department only ran on Windows XP and Windows 7 PCs. Once newer Windows 10 and 11 machines arrived, copying it over simply wouldn't run—on top of an interface that was hard to learn. I built this replacement to keep the same core workflow and official documents, just running natively on modern PCs and simple enough for any new staff member to pick up in minutes.",
        },
      },
      {
        type: "image",
        src: "/projects/sees-2-welcome.JPG",
        caption: {
          ar: "شاشة البداية؛ تفتح ملفات النظام القديم (.mdb) مباشرة أو أي ملف محفوظ بصيغة SQLite.",
          en: "Start screen—open saved SQLite dossiers or import legacy .mdb files directly.",
        },
      },
      {
        type: "image",
        src: "/projects/sees-2-dashboard.jpg",
        caption: {
          ar: "عند فتح الملف تتوزّع الدفعات (L3 وM1 وM2) تلقائياً مع ملخص سريع لعدد الطلبة والنتائج.",
          en: "Cohorts (L3, M1, M2) split automatically once a file is loaded, with a quick overview of student counts.",
        },
      },
      {
        type: "image",
        src: "/projects/sees-3-impressions.jpg",
        caption: {
          ar: "قسم الطباعة لاستخراج كشوف النقاط والوثائق، مع خيار التصدير بنموذج PROGRES بصيغة Word أو PDF.",
          en: "Printing section for transcripts and certificates, including direct Word/PDF export in the PROGRES layout.",
        },
      },
      {
        type: "image",
        src: "/projects/sees-5-releve-pdf.jpg",
        caption: {
          ar: "مثال لكشف نقاط بالصيغة التقليدية مُخرَج مباشرة كملف PDF وجاهز للطباعة.",
          en: "Sample classic-format transcript exported straight to PDF, ready to print.",
        },
      },
      {
        type: "image",
        src: "/projects/sees-6-progres-pdf.jpg",
        caption: {
          ar: "نفس البيانات بصيغة PROGRES؛ السداسيان في صفحة واحدة مع ترجمة المقاييس تلقائياً دون إنترنت.",
          en: "Same record in the PROGRES format—both semesters on one page with courses translated offline.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "شكر خاص",
          en: "Thanks",
        },
        body: {
          ar: "شكر خاص لعمال مصلحة التدريس على تعاونهم وتوفيرهم كل التفاصيل والتوضيحات التي احتجتها أثناء بناء البرنامج وتجربته.",
          en: "Special thanks to the Teaching Office staff (مصلحة التدريس) for their help and feedback while building and testing this.",
        },
      },
    ],
  },
  {
    id: "py-challenge-2026",
    slug: "py-challenge-2026",
    index: "02",
    category: "web-python",
    year: "2026",
    metaTag: {
      ar: "تطبيق ويب // LAN + أونلاين",
      en: "WEB APP // LAN + ONLINE",
    },
    title: {
      ar: "منصة PY-CHALLENGE 2026",
      en: "PY-CHALLENGE 2026 Platform",
    },
    summary: {
      ar: "منصة ويب لإدارة مسابقات البرمجة بوضعَي الشبكة المحلية (LAN) والإنترنت، مع شاشة عرض مباشرة للقاعات (tv.html) ونشر على Vercel.",
      en: "Web competition app with both local LAN and online modes, a live scoreboard screen (tv.html), and Vercel deployment.",
    },
    role: {
      ar: "مطور التطبيق والواجهة",
      en: "Full-Stack Developer",
    },
    stack: ["Web App", "Full-Stack", "LAN Sync", "tv.html", "Vercel"],
    problem: {
      ar: "تحتاج مسابقات البرمجة في الجامعة إلى نظام يعمل بثبات على الشبكة المحلية حتى مع ضعف الإنترنت، مع شاشة نتائج واضحة تُعرض على جهاز العرض في القاعة.",
      en: "University coding competitions need a system that runs reliably over a local LAN when Wi-Fi is spotty, paired with a clean live scoreboard for the room projector.",
    },
    solution: {
      ar: "بنيت منصة PY-CHALLENGE 2026 لتعمل سواء على الشبكة المحلية (LAN) أو عبر الإنترنت على Vercel، مع صفحة مستقلة لشاشة العرض (tv.html) تعرض الترتيب والمؤقت مباشرة.",
      en: "Built PY-CHALLENGE 2026 to work over a local event network (LAN) or hosted online on Vercel, with a separate display page (tv.html) showing live standings and timers.",
    },
    highlights: {
      ar: [
        "وضع تشغيل مزدوج: شبكة محلية (LAN) للقاعات + وضع أونلاين.",
        "شاشة عرض مخصصة للبث داخل المدرج أو القاعة (tv.html).",
        "جاهزة للنشر المباشر على Vercel بدون إعدادات معقدة.",
      ],
      en: [
        "Works in both local LAN mode for live rooms and online mode.",
        "Dedicated hall/TV spectator view (tv.html) for projectors.",
        "Deployed cleanly on Vercel with minimal setup.",
      ],
    },
    image: "/projects/py3.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "litenpc",
    slug: "litenpc",
    index: "03",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // شخصيات خفيفة",
      en: "PAPER PLUGIN // LIGHTWEIGHT NPC",
    },
    title: {
      ar: "إضافة LiteNPC",
      en: "LiteNPC",
    },
    summary: {
      ar: "إضافة Java خفيفة لخوادم Paper لإنشاء شخصيات NPC تفاعلية بأقل استهلاك لموارد الخادم.",
      en: "Lightweight Java plugin for Paper servers to create interactive NPCs without slowing down server ticks.",
    },
    role: {
      ar: "مطور إضافات Java / Paper",
      en: "Java & Paper Plugin Developer",
    },
    stack: ["Java", "Paper API", "Entity Packets", "YAML Config"],
    problem: {
      ar: "العديد من إضافات الشخصيات الافتراضية تستهلك موارد كبيرة من الخادم وتثقل الإعدادات في الخوادم الصغيرة والمتوسطة.",
      en: "Many NPC plugins add heavy tick loops and complicated setup for smaller multiplayer servers that only need simple interactive characters.",
    },
    solution: {
      ar: "بنيت إضافة تركز على الأساسيات: نقرات التفاعل، تنفيذ الأوامر، والحوارات عبر إعدادات بسيطة دون تحميل الخادم بكائنات ثقيلة.",
      en: "Built a lean Paper plugin focused on click triggers, command bindings, and customizable NPC profiles stored in straightforward YAML configs.",
    },
    highlights: {
      ar: [
        "استهلاك خفيف يحافظ على استقرار معدل TPS.",
        "ربط مباشر للتفاعل بالأوامر والرسائل المنسقة.",
        "ملفات إعداد واضحة وسهلة التعديل لمديري الخوادم.",
      ],
      en: [
        "Low server overhead to help keep TPS stable.",
        "Direct click hooks for commands and formatted player messages.",
        "Simple YAML configuration for quick server setup.",
      ],
    },
    image: "/projects/litenpc.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "autoxrayshield",
    slug: "autoxrayshield",
    index: "04",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // حماية التعدين",
      en: "PAPER PLUGIN // ANTI-XRAY",
    },
    title: {
      ar: "إضافة AutoXrayShield",
      en: "AutoXrayShield",
    },
    summary: {
      ar: "إضافة لخوادم Paper بلغة Java تراقب أنماط التعدين لاكتشاف حالات X-Ray المحتملة وتنبيه المشرفين دون إثقال الخادم.",
      en: "Paper server plugin in Java that flags suspicious X-Ray mining patterns for staff without heavy packet obfuscation.",
    },
    role: {
      ar: "مطور إضافات خوادم Java",
      en: "Java Server Plugin Developer",
    },
    stack: ["Java", "Paper API", "Heuristics", "Async Alerts"],
    problem: {
      ar: "إخفاء الخامات عبر تعديل حزم الشبكة يضغط على المعالج والشبكة، بينما العد البسيط للكتل يعطي الكثير من الإنذارات الكاذبة.",
      en: "Packet-level ore hiding can tax server CPU and bandwidth, while simple block counters flood moderators with false alarms.",
    },
    solution: {
      ar: "طورت نظام فحص يتابع مسار الحفر ونسبة الخامات النادرة خلال نافذة زمنية محددة ليرسل تنبيهات واضحة للمشرفين.",
      en: "Wrote a pattern-based detector that checks mining paths, rare-ore ratios, and time windows to alert moderators accurately.",
    },
    highlights: {
      ar: [
        "فحص يعتمد على مسار الحفر ونسب الخامات لتقليل الإنذارات الكاذبة.",
        "أخف على الخادم والشبكة من حلول تعديل الحزم الثقيلة.",
        "تنبيهات وسجلات واضحة لفريق الإشراف.",
      ],
      en: [
        "Checks mining paths and ore ratios to reduce false positives.",
        "Avoids heavy chunk packet rewriting on the server.",
        "Readable alert logs for server staff.",
      ],
    },
    image: "/projects/AutoXrayShield.webp",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "brandhud",
    slug: "brandhud",
    index: "05",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // واجهة عرض",
      en: "PAPER PLUGIN // HUD OVERLAY",
    },
    title: {
      ar: "إضافة BrandHUD",
      en: "BrandHUD",
    },
    summary: {
      ar: "إضافة خفيفة لخوادم Paper تعرض اسم الخادم وبعض المؤشرات الأساسية في واجهة اللاعب دون تشويش على اللعب.",
      en: "Simple Paper plugin that displays server branding and basic status info in the player HUD without cluttering the screen.",
    },
    role: {
      ar: "مطور إضافات Java",
      en: "Java Plugin Developer",
    },
    stack: ["Java", "Paper API", "Adventure / BossBar", "ActionBar HUD"],
    problem: {
      ar: "اللوحات الجانبية الطويلة في كثير من الخوادم تحجب جزءاً كبيراً من الشاشة وتشتت اللاعبين.",
      en: "Tall scoreboard sidebars often take up too much screen space and distract players.",
    },
    solution: {
      ar: "بنيت إضافة تعرض اسم الخادم والمعلومات الأساسية عبر قنوات الواجهة المدمجة في اللعبة بشكل مرتب وخفيف.",
      en: "Built a clean HUD overlay using native client channels so server info stays readable without extra mods.",
    },
    highlights: {
      ar: [
        "عرض مدمج ومرتب لهوية الخادم والمعلومات الأساسية.",
        "تحديثات خفيفة متوافقة مع دورات الخادم.",
        "يعمل مع عملاء اللعبة العاديين دون الحاجة لمودات.",
      ],
      en: [
        "Compact layout for server branding and key info.",
        "Lightweight updates aligned with server ticks.",
        "Works directly for vanilla clients on Paper.",
      ],
    },
    image: "/projects/BrandHUD.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "holobuild",
    slug: "holobuild",
    index: "06",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // معاينة البناء",
      en: "FABRIC MOD // HOLOGRAPHIC BUILDER",
    },
    title: {
      ar: "مود Holobuild",
      en: "Holobuild",
    },
    summary: {
      ar: "مود Fabric يساعد في البناء عبر معاينة مخططات هولوغرافية لعدة هياكل مع أدوات تحديد ومحاذاة داخل العالم.",
      en: "Fabric mod for previewing and aligning multiple holographic build schematics directly in the world.",
    },
    role: {
      ar: "مطور مودات Fabric",
      en: "Fabric Mod Developer",
    },
    stack: ["Java", "Fabric API", "World Rendering", "Spatial Selection"],
    problem: {
      ar: "بناء أو تكرار عدة مبانٍ متجاورة يصبح أسهل بكثير عند معاينة المخططات معاً في نفس الوقت وتحديد حدودها بدقة.",
      en: "Aligning several nearby builds is much easier when you can preview multiple schematics side by side and adjust selection bounds.",
    },
    solution: {
      ar: "أضفت نظام عرض هولوغرافي على Fabric يدعم أكثر من هيكل في آن واحد مع أدوات تحديد ومحاذاة واضحة.",
      en: "Implemented a multi-structure holographic preview system in Fabric with bounding selection and alignment controls.",
    },
    highlights: {
      ar: [
        "معاينة عدة مخططات هولوغرافية في نفس المشهد.",
        "أدوات تحديد فراغية لتسريع البناء وتكرار التصاميم.",
        "رسم واضح للطبقات دون حجب الرؤية أثناء اللعب.",
      ],
      en: [
        "Manage multiple holographic previews at once.",
        "Bounding selection tools to speed up building.",
        "Clean ghost rendering that stays out of the way.",
      ],
    },
    image: "/projects/Holobuild.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "chestmemory",
    slug: "chestmemory",
    index: "07",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // البحث في الصناديق",
      en: "FABRIC MOD // STORAGE SEARCH",
    },
    title: {
      ar: "مود ChestMemory",
      en: "ChestMemory",
    },
    summary: {
      ar: "مود Fabric يحفظ محتويات الصناديق التي تفتحها محلياً لتجد أي غرض بسرعة داخل مستودعات التخزين الكبيرة.",
      en: "Fabric mod that indexes chest contents locally as you open them so you can locate stored items quickly.",
    },
    role: {
      ar: "مطور مودات Fabric",
      en: "Fabric Mod Developer",
    },
    stack: ["Java", "Fabric API", "Local Cache", "Quick Recall UI"],
    problem: {
      ar: "البحث اليدوي عن غرض وسط عشرات الصناديق يضيع الوقت ويقطع التركيز أثناء البناء أو اللعب.",
      en: "Opening dozens of chests one by one to find a single item wastes time in large storage rooms.",
    },
    solution: {
      ar: "صممت فهرساً محلياً يتذكر محتويات كل صندوق عند فتحه ويظهر لك موقع الصندوق المطلوب فوراً عند البحث.",
      en: "Built a local index that remembers chest contents whenever you open them and highlights the matching chest on search.",
    },
    highlights: {
      ar: [
        "حفظ وتحديث تلقائي لمحتوى الصناديق عند فتحها.",
        "بحث سريع يحدد الصندوق الذي يحتوي الغرض بصرياً.",
        "تخزين محلي خفيف دون التأثير على الإطارات.",
      ],
      en: [
        "Automatic local indexing as containers are opened.",
        "Quick search that visually marks the target chest.",
        "Lightweight client storage with smooth frame rates.",
      ],
    },
    image: "/projects/ChestMemory.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "safezonemap",
    slug: "safezonemap",
    index: "08",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // خريطة مصغرة وكاملة",
      en: "FABRIC MOD // MINIMAP & CAVES",
    },
    title: {
      ar: "مود SafeZoneMap",
      en: "SafeZoneMap",
    },
    summary: {
      ar: "مود خريطة مصغّرة وشاملة لـ Fabric مع وضع لعرض الكهوف ومؤشرات واضحة للكائنات القريبة.",
      en: "Minimap and full-screen world map mod for Fabric featuring a cave layer mode and clear entity markers.",
    },
    role: {
      ar: "مطور مودات Fabric",
      en: "Fabric Mod Developer",
    },
    stack: ["Java", "Fabric API", "2D Chunk Canvas", "Entity Radar"],
    problem: {
      ar: "بعض مودات الخرائط تزدحم بالأيقونات أو تسبب تقطعاً في الإطارات عند استكشاف الكهوف أو التنقل السريع.",
      en: "Many map mods clutter the HUD with noisy icons or stutter when loading chunks and underground caves.",
    },
    solution: {
      ar: "بنيت مود خريطة مصغّرة وخريطة كاملة مع وضع خاص لطبقات الكهوف وأيقونات واضحة للكائنات.",
      en: "Built a smooth minimap and full-screen map on Fabric with a dedicated cave-depth view and clean entity indicators.",
    },
    highlights: {
      ar: [
        "تبديل سلس بين الخريطة المصغّرة والخريطة الكاملة.",
        "وضع لعرض طبقات الكهوف تحت الأرض.",
        "مؤشرات واضحة ومرتبة للكائنات دون تشويش.",
      ],
      en: [
        "Smooth transition between minimap and full-screen map.",
        "Dedicated cave-view mode for underground exploration.",
        "Legible entity markers without screen clutter.",
      ],
    },
    image: "/projects/SafeZoneMap.jpg",
    liveUrl: "",
    repoUrl: "",
  },
];
