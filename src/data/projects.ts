import type { BilingualText } from "@/data/site";

export type ProjectCategory =
  | "web-python"
  | "minecraft"
  | "automation"
  | "content";

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  year: string;
  metaTag: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  role: BilingualText;
  stack: string[];
  problem: BilingualText;
  solution: BilingualText;
  highlights: {
    ar: string[];
    en: string[];
  };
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
    label: { ar: "ويب وبايثون", en: "Web & Python" },
  },
  {
    id: "minecraft",
    label: { ar: "تطوير ماينكرافت", en: "Minecraft Dev" },
  },
  {
    id: "automation",
    label: { ar: "أتمتة وهندسة", en: "Automation" },
  },
  {
    id: "content",
    label: { ar: "محتوى وورشات", en: "Content & Workshops" },
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "sees-modern",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "py-challenge-2026",
    index: "02",
    category: "web-python",
    year: "2026",
    metaTag: {
      ar: "منصة مسابقات متكاملة // LAN + ONLINE",
      en: "FULL-STACK COMPETITION // LAN + ONLINE",
    },
    title: {
      ar: "منصة PY-CHALLENGE 2026",
      en: "PY-CHALLENGE 2026 Platform",
    },
    summary: {
      ar: "تطبيق ويب متكامل لإدارة مسابقات بايثون بوضعَي الشبكة المحلية والإنترنت، مع شاشة عرض مباشرة للقاعات (tv.html) ونشر على Vercel.",
      en: "Full-stack web competition platform supporting LAN and online modes, a dedicated live hall display (tv.html), and Vercel deployment.",
    },
    role: {
      ar: "مهندس النظام ومطور الواجهة والخلفية",
      en: "Full-Stack Architect & Developer",
    },
    stack: ["Web App", "Full-Stack", "LAN Sync", "tv.html", "Vercel"],
    problem: {
      ar: "تحتاج المسابقات البرمجية الجامعية إلى نظام موثوق يعمل داخل الشبكة المحلية بدون اعتماد كلي على سرعة الإنترنت، مع لوحة نتائج فورية واضحة لجمهور المدرج.",
      en: "Campus coding competitions need deterministic execution that works cleanly over a local LAN as well as online, paired with an unmistakable live scoreboard for auditorium projection.",
    },
    solution: {
      ar: "تم بناء منصة PY-CHALLENGE 2026 بهيكل يدعم الاتصال المحلي (LAN) والنشر السحابي عبر الإنترنت في آنٍ واحد، مع فصل شاشة الجمهور المستقلة (tv.html) لعرض الترتيب والمؤقتات في الزمن الحقيقي.",
      en: "Engineered a dual-mode competition platform capable of running seamlessly on local event networks or deployed on Vercel, featuring an isolated projector/TV display endpoint (tv.html) for live standings and round timers.",
    },
    highlights: {
      ar: [
        "وضع تشغيل مزدوج: شبكة محلية (LAN) للفعاليات الحضورية + وضع أونلاين.",
        "شاشة عرض مخصصة للبث داخل القاعات (tv.html) بتباين عالٍ.",
        "بنية قابلة للنشر الفوري بدون تعقيد على Vercel.",
      ],
      en: [
        "Dual-mode operation: local LAN mode for live rooms plus online cloud mode.",
        "Dedicated live hall/TV spectator view (tv.html) optimized for auditorium displays.",
        "Zero-friction deployment architecture targeting Vercel.",
      ],
    },
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "litenpc",
    index: "03",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // تفاعل خفيف",
      en: "PAPER PLUGIN // LIGHTWEIGHT NPC",
    },
    title: {
      ar: "إضافة LiteNPC",
      en: "LiteNPC",
    },
    summary: {
      ar: "إضافة Java خفيفة لخوادم ماينكرافت Paper لإنشاء شخصيات تفاعلية مخصصة بأقل استهلاك ممكن لموارد الخادم.",
      en: "Lightweight Minecraft Paper Java plugin for custom interactive NPCs engineered for minimal server tick overhead.",
    },
    role: {
      ar: "مطور Java وأنظمة خوادم Paper",
      en: "Java & Paper Plugin Developer",
    },
    stack: ["Java", "Paper API", "Entity Packets", "YAML Config"],
    problem: {
      ar: "العديد من إضافات الشخصيات الافتراضية تضيف أعباءً ثقيلة على دورات الخادم (TPS) وتتعقد إعداداتها في الخوادم المتوسطة والصغيرة.",
      en: "Heavyweight NPC plugins frequently introduce unnecessary tick overhead, bloated dependencies, and complex setup for lean multiplayer servers.",
    },
    solution: {
      ar: "تصميم إضافة LiteNPC ببنية نظيفة تركز على تفاعلات النقر، الأوامر، والحوارات المخصصة بدون كائنات ثقيلة تستهلك المعالج.",
      en: "Designed a clean Paper plugin focused on responsive click interactions, command bindings, and customizable NPC profiles without heavy AI tick loops.",
    },
    highlights: {
      ar: [
        "أثر منخفض للغاية على أداء الخادم واستقرار معدل TPS.",
        "ربط مرن للتفاعلات بالأوامر والرسائل المنسّقة.",
        "تهيئة نظيفة وبسيطة لمديري الخوادم.",
      ],
      en: [
        "Minimal server footprint designed to keep TPS stable under load.",
        "Flexible interaction hooks for commands and formatted player prompts.",
        "Clean configuration structure tailored for fast server deployment.",
      ],
    },
    image: "/projects/litenpc.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "autoxrayshield",
    index: "04",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // حماية استكشافية",
      en: "PAPER PLUGIN // HEURISTIC SHIELD",
    },
    title: {
      ar: "إضافة AutoXrayShield",
      en: "AutoXrayShield",
    },
    summary: {
      ar: "محرك استكشافي صديق لأداء الخادم بلغة Java لكشف سلوكيات التعدين غير المشروعة (Anti-Xray) وتنبيه المشرفين بدقة.",
      en: "Server-friendly Java heuristic engine for Paper servers to detect suspicious X-Ray mining patterns with minimal performance cost.",
    },
    role: {
      ar: "مهندس أنظمة الحماية والتحليل السلوكي",
      en: "Plugin Architect & Heuristic Engineer",
    },
    stack: ["Java", "Paper API", "Heuristics", "Async Alerts"],
    problem: {
      ar: "طرق إخفاء الخامات التقليدية عبر الحزم تستهلك الذاكرة والمعالج، بينما يضيع المشرفون في تنبيهات كاذبة متكررة.",
      en: "Packet-level ore obfuscation can strain CPU and bandwidth, while naive block-count triggers flood staff with false positives.",
    },
    solution: {
      ar: "بناء محرك استكشافي (Heuristic Engine) يراقب أنماط الحفر، نسبة الخامات النادرة، وتغير المسارات عبر الزمن دون تعديل حزم العالم الثقيلة.",
      en: "Built an event-driven heuristic engine that evaluates mining trajectories, ore ratios, and time-window thresholds without taxing chunk packet streaming.",
    },
    highlights: {
      ar: [
        "تحليل سلوكي ذكي يقلل التنبيهات الكاذبة.",
        "تأثير شبه معدوم على الشبكة ومعالج الخادم مقارنة بحلول Packet Obfuscation.",
        "سجلات وتنبيهات فورية مرتبة لفريق الإشراف.",
      ],
      en: [
        "Trajectory and ratio-based heuristics minimizing false-positive flags.",
        "Server-friendly footprint avoiding heavy chunk packet rewriting.",
        "Clear, structured alert logs for moderation staff.",
      ],
    },
    image: "/projects/AutoXrayShield.webp",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "brandhud",
    index: "05",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "إضافة Paper // واجهة عرض مخصصة",
      en: "PAPER PLUGIN // CUSTOM HUD",
    },
    title: {
      ar: "إضافة BrandHUD",
      en: "BrandHUD",
    },
    summary: {
      ar: "إضافة واجهة معلومات نظيفة (Custom HUD Overlay) لخوادم ماينكرافت متعددة اللاعبين تعرض الهوية والمؤشرات دون تشويش بصري.",
      en: "Clean custom HUD overlay plugin for Paper multiplayer servers delivering crisp server branding and status indicators without screen clutter.",
    },
    role: {
      ar: "مطور واجهات خوادم Java",
      en: "Java HUD & Server Developer",
    },
    stack: ["Java", "Paper API", "Adventure / BossBar", "ActionBar HUD"],
    problem: {
      ar: "معظم الخوادم تعتمد على لوحات جانبية مزدحمة تحجب مساحة الرؤية وتشتت اللاعبين أثناء اللعب.",
      en: "Traditional scoreboard sidebars often crowd the viewport and distract players with redundant visual noise.",
    },
    solution: {
      ar: "تطوير نظام عرض مدمج وأنيق يوظف عناصر الواجهة الأصلية بطريقة متوازنة لعرض اسم الخادم والمعلومات الأساسية بأسلوب تحريري واضح.",
      en: "Implemented a minimal, structured overlay engine leveraging native client channels to keep status telemetry crisp and unobtrusive.",
    },
    highlights: {
      ar: [
        "عرض منضبط لهوية الخادم والمعلومات الحيوية بدون ازدحام.",
        "تحديثات متزامنة وخفيفة للمشتركين عبر حزم قياسية.",
        "توافق تام مع اللاعبين دون الحاجة لتحميل مودات إضافية.",
      ],
      en: [
        "Uncluttered HUD layout highlighting essential server telemetry.",
        "Lightweight update cycles aligned with server tick pacing.",
        "Works out-of-the-box for vanilla clients connecting to Paper.",
      ],
    },
    image: "/projects/BrandHUD.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "holobuild",
    index: "06",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // بناء هولوغرافي متعدد",
      en: "FABRIC MOD // HOLOGRAPHIC BUILDER",
    },
    title: {
      ar: "مود Holobuild",
      en: "Holobuild",
    },
    summary: {
      ar: "أداة بناء وتحديد هولوغرافية متعددة الهياكل على منصة Fabric لتخطيط المخططات والمباني بدقة قبل التنفيذ.",
      en: "Minecraft Fabric mod for multi-structure holographic building, spatial selection, and blueprint alignment.",
    },
    role: {
      ar: "مطور مودات Fabric والرسوميات",
      en: "Fabric Mod & Rendering Developer",
    },
    stack: ["Java", "Fabric API", "World Rendering", "Spatial Selection"],
    problem: {
      ar: "تنسيق عدة مبانٍ متجاورة وتكرار التصاميم بدقة فراغية يتطلب معاينة بصرية متعددة الهياكل في نفس المشهد.",
      en: "Coordinating multiple structures across a build zone requires simultaneous holographic previews and fast spatial selection controls.",
    },
    solution: {
      ar: "تطوير مود Holobuild لإدارة عدة مخططات هولوغرافية في آن واحد مع أدوات تحديد ومحاور محاذاة واضحة داخل العالم.",
      en: "Built a multi-structure holographic projection system on Fabric with precision bounding selection and intuitive alignment tools.",
    },
    highlights: {
      ar: [
        "دعم معاينة عدة هياكل هولوغرافية في وقت واحد.",
        "أدوات تحديد فراغية دقيقة لتسريع مشاريع البناء.",
        "تصيير بصري نظيف يميّز الطبقات دون حجب الرؤية.",
      ],
      en: [
        "Simultaneous multi-structure holographic blueprint management.",
        "Precision spatial selection tools for structured workflows.",
        "Clean wireframe and ghost rendering with low frame overhead.",
      ],
    },
    image: "/projects/Holobuild.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "chestmemory",
    index: "07",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // فهرسة التخزين",
      en: "FABRIC MOD // STORAGE INDEXING",
    },
    title: {
      ar: "مود ChestMemory",
      en: "ChestMemory",
    },
    summary: {
      ar: "مود Fabric لفهرسة محتويات الصناديق محلياً واستدعاء مواقع العناصر بسرعة فائقة في المستودعات الكبيرة.",
      en: "Minecraft Fabric mod providing custom storage indexing and quick-recall search across large chest rooms.",
    },
    role: {
      ar: "مطور مودات Fabric وهياكل البيانات",
      en: "Fabric Mod & Data Indexing Developer",
    },
    stack: ["Java", "Fabric API", "Local Cache", "Quick Recall UI"],
    problem: {
      ar: "البحث اليدوي عن مورد محدد بين عشرات أو مئات الصناديق يضيع الوقت ويعطل وتيرة اللعب والبناء.",
      en: "Manually scanning rows of chests in large storage halls wastes time and interrupts building sessions.",
    },
    solution: {
      ar: "إنشاء فهرس ذكي يتذكر محتوى كل صندوق عند فتحه ويتيح استرجاع موقع أي عنصر فوراً عبر استعلام سريع ومؤشر اتجاهي واضح.",
      en: "Created a client-side storage memory index that records container inventories on inspection and highlights matching chests on demand.",
    },
    highlights: {
      ar: [
        "فهرسة تلقائية لمحتوى الصناديق مع تحديث مستمر عند الفتح.",
        "بحث فوري واسترجاع بصري لموقع الصندوق المستهدف.",
        "تخزين خفيف وسريع الاستجابة بدون إبطاء العميل.",
      ],
      en: [
        "Automatic snapshot indexing whenever containers are accessed.",
        "Instant search and visual chest recall highlights.",
        "Compact local index structure with zero frame drops.",
      ],
    },
    image: "/projects/ChestMemory.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "safezonemap",
    index: "08",
    category: "minecraft",
    year: "2025",
    metaTag: {
      ar: "مود Fabric // خريطة مصغّرة وكاملة",
      en: "FABRIC MOD // MINIMAP & CAVE VIEW",
    },
    title: {
      ar: "مود SafeZoneMap",
      en: "SafeZoneMap",
    },
    summary: {
      ar: "مود خريطة مصغّرة وشاملة لـ Fabric مع عرض طبقات الكهوف ومؤشرات نظيفة وواضحة للكائنات.",
      en: "Smooth Fabric minimap and full-screen world map featuring cave layer rendering and clean entity indicators.",
    },
    role: {
      ar: "مطور مودات Fabric والواجهات الرسومية",
      en: "Fabric Mod & Map Rendering Developer",
    },
    stack: ["Java", "Fabric API", "2D Chunk Canvas", "Entity Radar"],
    problem: {
      ar: "كثيراً ما تعاني مودات الخرائط من تشوش المؤشرات أو تقطع الإطارات أثناء التنقل السريع أو استكشاف الكهوف العميقة.",
      en: "Many map mods clutter the screen with noisy icons or suffer frame pacing dips during rapid chunk loading and cave exploration.",
    },
    solution: {
      ar: "بناء مود SafeZoneMap بعرض سلس للخريطة المصغّرة والكاملة، مع تبديل ذكي لطبقة الكهوف ورموز منضبطة للكائنات.",
      en: "Engineered a smooth tile-rendered minimap and full-screen map on Fabric with dedicated cave-depth slicing and crisp entity markers.",
    },
    highlights: {
      ar: [
        "انتقال سلس بين الخريطة المصغّرة والخريطة الكاملة.",
        "وضع عرض خاص بالكهوف والطبقات تحت الأرض.",
        "مؤشرات بصرية نظيفة تسهل التمييز السريع للكائنات.",
      ],
      en: [
        "Fluid minimap and full-screen map navigation.",
        "Dedicated cave-view mode for underground exploration.",
        "Clean, legible entity indicators without HUD clutter.",
      ],
    },
    image: "/projects/SafeZoneMap.jpg",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "python-automation-suite",
    index: "09",
    category: "web-python",
    year: "2024–2026",
    metaTag: {
      ar: "أتمتة بايثون // أدوات سطح المكتب",
      en: "PYTHON TOOLS // DESKTOP AUTOMATION",
    },
    title: {
      ar: "أدوات الأتمتة بلغة بايثون",
      en: "Python Desktop Automation Suite",
    },
    summary: {
      ar: "أدوات سطح مكتب متعددة الخيوط بلغة بايثون باستخدام easygui وcolorama، مع تخزين معياري للحالة والبيانات في SQLite.",
      en: "Multi-threaded Python desktop tools built with easygui and colorama, paired with modular SQLite data persistence.",
    },
    role: {
      ar: "مطور أدوات وأتمتة بايثون",
      en: "Python Automation & Tooling Developer",
    },
    stack: ["Python", "Threading", "SQLite", "easygui", "colorama", "CLI Tooling"],
    problem: {
      ar: "المهام المتكررة في معالجة الملفات وإدارة البيانات المحلية تستهلك جهداً يدوياً كبيراً عند غياب أدوات سريعة وواضحة التشغيل.",
      en: "Repetitive file workflows and local data tasks drain time when tools lack concurrency, persistent state, and clear operator feedback.",
    },
    solution: {
      ar: "تطوير أدوات بايثون تعتمد المعالجة متعددة الخيوط وواجهات سهلة (easygui / colorama) بهيكل وحدات منظم مع حفظ الحالة في قواعد SQLite.",
      en: "Built concurrent Python utilities pairing clean terminal telemetry (colorama) and quick dialog prompts (easygui) with modular architecture backed by relational SQLite storage.",
    },
    highlights: {
      ar: [
        "معالجة متوازية (Multi-threading) لتسريع المهام الدفعية.",
        "تجربة تشغيل واضحة للمستخدم النهائي عبر easygui ومخرجات ملونة عبر colorama.",
        "حفظ موثوق للبيانات والسجلات في قواعد SQLite المحلية.",
      ],
      en: [
        "Multi-threaded task pipelines for responsive batch automation.",
        "Accessible operator flows combining easygui dialogs and colorama console states.",
        "Modular local persistence backed by structured SQLite databases.",
      ],
    },
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "plc-embedded-prototypes",
    index: "10",
    category: "automation",
    year: "2024–2026",
    metaTag: {
      ar: "أتمتة صناعية // نماذج PLC وArduino",
      en: "INDUSTRIAL CONTROL // PLC & EMBEDDED",
    },
    title: {
      ar: "نظام إشارات مرور PLC ونماذج مدمجة",
      en: "PLC Traffic Control & Embedded Prototypes",
    },
    summary: {
      ar: "تحكم في إشارات المرور بالاعتماد على الحساسات ومنطق PLC، محاكاة دوائر Arduino على Tinkercad، وتصميم مفاهيمي لطائرة مسيّرة أحادية.",
      en: "Sensor-based PLC traffic light control logic, Arduino/Tinkercad circuit simulations, and a single-drone concept design.",
    },
    role: {
      ar: "طالب ومصمم أنظمة آلية وتحكم",
      en: "Automation & Control Systems Designer",
    },
    stack: ["PLC Logic", "Sensors", "Arduino", "Tinkercad", "Drone Concept"],
    problem: {
      ar: "ربط المنطق الصناعي التتابعي بالحساسات الواقعية يتطلب التحقق من التوقيت والأمان في بيئة محاكاة قبل التنفيذ الميداني.",
      en: "Translating sequential industrial automation logic onto real-world sensors requires deterministic timing validation and circuit simulation prior to hardware assembly.",
    },
    solution: {
      ar: "تصميم منطق تحكم ذكي لإشارات المرور يستجيب لحساسات الكثافة المرورية، وبناء محاكاة دوائر متكاملة في Tinkercad، مع وضع تصور هندسي لمنظومة طائرة مسيّرة أحادية.",
      en: "Engineered sensor-triggered PLC traffic light sequencing, validated embedded wiring and sensor thresholds in Tinkercad/Arduino simulations, and drafted a single-drone structural concept.",
    },
    highlights: {
      ar: [
        "منطق تحكم مروري ديناميكي مرتبط بقراءات الحساسات والمؤقتات الصناعية.",
        "اختبار الدوائر والبرمجيات المدمجة عبر Tinkercad وArduino.",
        "دراسة تصميم مفاهيمي لمنظومة طائرة مسيّرة أحادية (Single-Drone Concept).",
      ],
      en: [
        "Sensor-driven PLC traffic sequencing replacing rigid static timers.",
        "Verified circuit logic and embedded code in Tinkercad/Arduino.",
        "Single-drone architectural concept integrating propulsion and control layout.",
      ],
    },
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "content-campus-workshops",
    index: "11",
    category: "content",
    year: "2024–2026",
    metaTag: {
      ar: "محتوى تقني // ورشات جامعية",
      en: "TECH CONTENT // CAMPUS WORKSHOPS",
    },
    title: {
      ar: "منصة المهندس عبد الرحمان والورشات الجامعية",
      en: "Eng Abderrahmane & Campus Workshops",
    },
    summary: {
      ar: "سلسلة ريلز ومنشورات تعليمية تتابعها نحو 25 ألف طالب على @eng_abderrahmane، وورشة PowerPoint بالمدرج 3 في فيفري 2026.",
      en: "Educational reels and carousels reaching ~25K students on @eng_abderrahmane, alongside the Feb 2026 campus PowerPoint workshop.",
    },
    role: {
      ar: "صانع محتوى تقني ومؤطّر ورشات",
      en: "Tech Content Creator & Workshop Speaker",
    },
    stack: ["85+ Posts", "~25K Followers", "AI Workflows", "PowerPoint Workshop"],
    problem: {
      ar: "يواجه طلبة الجامعة صعوبة في ربط الدروس النظرية بأدوات الذكاء الاصطناعي العملية ومهارات العرض والتنظيم الأكاديمي.",
      en: "University students often struggle to bridge theoretical coursework with practical AI productivity workflows and clear presentation design.",
    },
    solution: {
      ar: "إنتاج أكثر من 85 منشوراً تعليمياً مركزاً على @eng_abderrahmane، وتأطير ورشة PowerPoint حضورية للطلبة في المدرج رقم 3 بكلية العلوم والتكنولوجيا بجامعة بسكرة (فيفري 2026).",
      en: "Published 85+ actionable educational posts and reels on @eng_abderrahmane, and led an in-person student PowerPoint workshop at Lecture Hall 3, Faculty of Science & Technology (Feb 2026).",
    },
    highlights: {
      ar: [
        "نحو 25 ألف متابع من الطلبة والمهتمين بالتقنية عبر إنستغرام.",
        "تغطية عملية لأدوات الذكاء الاصطناعي والحياة الجامعية عبر +85 منشوراً.",
        "ورشة تدريبية حضورية في PowerPoint — المدرج 3، كلية العلوم والتكنولوجيا (فيفري 2026).",
      ],
      en: [
        "~25K follower community across Algerian & Arabic-speaking university students.",
        "85+ educational reels & carousels on campus productivity and practical AI tools.",
        "Delivered campus PowerPoint workshop in Lecture Hall 3, Faculty of Science & Technology (Feb 2026).",
      ],
    },
    image: "",
    liveUrl: "https://instagram.com/eng_abderrahmane",
    repoUrl: "",
  },
];
