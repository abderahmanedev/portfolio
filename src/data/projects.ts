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
    id: "py-challenge-2026",
    index: "01",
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
    index: "02",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "autoxrayshield",
    index: "03",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "brandhud",
    index: "04",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "holobuild",
    index: "05",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "chestmemory",
    index: "06",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "safezonemap",
    index: "07",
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
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "python-automation-bots",
    index: "08",
    category: "web-python",
    year: "2024–2026",
    metaTag: {
      ar: "أتمتة بايثون // بوتات تيليجرام",
      en: "PYTHON TOOLS // TELEGRAM BOTS",
    },
    title: {
      ar: "أدوات الأتمتة وبوتات تيليجرام",
      en: "Python Automation & Telegram Bots",
    },
    summary: {
      ar: "أدوات سطح مكتب متعددة الخيوط بلغة بايثون باستخدام easygui وcolorama، بالإضافة إلى بوتات تيليجرام معيارية مدعومة بـ SQLite.",
      en: "Multi-threaded Python desktop tools built with easygui and colorama, alongside modular SQLite-backed Telegram bots.",
    },
    role: {
      ar: "مطور أتمتة بايثون وبوتات",
      en: "Python Automation & Bot Developer",
    },
    stack: ["Python", "Threading", "SQLite", "easygui", "colorama", "Telegram Bot API"],
    problem: {
      ar: "المهام المتكررة في إدارة الملفات والمجتمعات الرقمية تستهلك جهداً يدوياً كبيراً عند غياب أدوات سريعة وواضحة التشغيل.",
      en: "Repetitive file workflows and community management tasks drain time when tools lack concurrency, persistent state, and clear operator feedback.",
    },
    solution: {
      ar: "تطوير أدوات بايثون تعتمد المعالجة متعددة الخيوط وواجهات سهلة (easygui / colorama)، وبناء بوتات تيليجرام بهيكل وحدات (Modular) مع حفظ الحالة في SQLite.",
      en: "Built concurrent Python utilities pairing clean terminal telemetry (colorama) and quick dialog prompts (easygui) with modular Telegram bots backed by relational SQLite storage.",
    },
    highlights: {
      ar: [
        "معالجة متوازية (Multi-threading) لتسريع المهام الدفعية.",
        "تجربة تشغيل واضحة للمستخدم النهائي عبر easygui ومخرجات ملونة عبر colorama.",
        "حفظ موثوق للبيانات والجلسات في قواعد SQLite ضمن بوتات تيليجرام.",
      ],
      en: [
        "Multi-threaded task pipelines for responsive batch automation.",
        "Accessible operator flows combining easygui dialogs and colorama console states.",
        "Modular Telegram bot architecture with persistent SQLite data storage.",
      ],
    },
    image: "",
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "plc-embedded-prototypes",
    index: "09",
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
    index: "10",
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
      ar: "سلسلة ريلز ومنشورات تعليمية تتابعها نحو 25 ألف طالب على @eng_abderrahmane، مجتمع @spywebtech، وورشة PowerPoint بالمدرج 3 في فيفري 2026.",
      en: "Educational reels and carousels reaching ~25K students on @eng_abderrahmane, the @spywebtech tech hub, and the Feb 2026 campus PowerPoint workshop.",
    },
    role: {
      ar: "صانع محتوى تقني ومؤطّر ورشات",
      en: "Tech Content Creator & Workshop Speaker",
    },
    stack: ["85+ Posts", "~25K Followers", "SpyWeb | TECH", "PowerPoint Workshop"],
    problem: {
      ar: "يواجه طلبة الجامعة صعوبة في ربط الدروس النظرية بأدوات الذكاء الاصطناعي العملية ومهارات العرض والتنظيم الأكاديمي.",
      en: "University students often struggle to bridge theoretical coursework with practical AI productivity workflows and clear presentation design.",
    },
    solution: {
      ar: "إنتاج أكثر من 85 منشوراً تعليمياً مركزاً على @eng_abderrahmane، وإدارة قناة SpyWeb | TECH للموارد التقنية، وتأطير ورشة PowerPoint حضورية للطلبة في المدرج رقم 3 بكلية العلوم والتكنولوجيا بجامعة بسكرة (فيفري 2026).",
      en: "Published 85+ actionable educational posts and reels on @eng_abderrahmane, curated technical guides on @spywebtech, and led an in-person student PowerPoint workshop at Lecture Hall 3, Faculty of Science & Technology (Feb 2026).",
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
