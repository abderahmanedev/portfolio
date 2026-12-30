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

export type BadgeColor =
  | "cyan"
  | "indigo"
  | "amber"
  | "blue"
  | "red"
  | "emerald"
  | "zinc";

export interface ProjectBadge {
  label: string;
  value: string;
  color: BadgeColor;
  href?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index?: string;
  category: ProjectCategory;
  year: string;
  metaTag: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  fullDescription?: BilingualText;
  role: BilingualText;
  stack: string[];
  badges?: ProjectBadge[];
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
   * Homepage card cover banner (recommended 1039x359 wide aspect ratio),
   * e.g., "/projects/py-banner.jpg".
   */
  image: string;
  /**
   * Optional standalone `/projects/[slug]` hero image (recommended 16:9):
   * - non-empty string: renders this image as the detail page hero
   * - undefined: falls back to `image`
   * - null: hides the top hero image block on `/projects/[slug]` completely
   */
  detailImage?: string | null;
  imageAlt?: BilingualText;
  /** Optional external links; hidden automatically when empty. */
  githubUrl?: string;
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
    id: "py-challenge-2026",
    slug: "py-challenge-2026",
    index: "01",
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
    badges: [
      { label: "PLATFORM", value: "WEB APP", color: "cyan" },
      { label: "MODE", value: "LAN + ONLINE", color: "indigo" },
      { label: "SCREEN", value: "TV.HTML LIVE", color: "amber" },
      { label: "HOSTING", value: "VERCEL", color: "zinc" },
      { label: "YEAR", value: "2026", color: "blue" },
    ],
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
    image: "/projects/py-card.jpg",
    detailImage: "/projects/py-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "litenpc",
    slug: "litenpc",
    index: "2",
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
    badges: [
      { label: "PAPER", value: "1.21+", color: "cyan" },
      { label: "DEPENDENCY", value: "PACKETEVENTS", color: "indigo" },
      { label: "JAVA", value: "21+", color: "amber" },
      { label: "RELEASE", value: "V1.0.0", color: "blue" },
      {
        label: "GITHUB",
        value: "SOURCE CODE",
        color: "red",
        href: "https://github.com/abderahmanedev/litenpc-plugin",
      },
    ],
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
    image: "/projects/litenpc-card.jpg",
    detailImage: "/projects/litenpc-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    githubUrl: "https://github.com/abderahmanedev/litenpc-plugin",
    liveUrl: "",
    repoUrl: "",
    caseStudy: [
      {
        type: "text",
        heading: {
          ar: "كيف بدأت القصة؟",
          en: "How It Started",
        },
        body: {
          ar: "بدأت علاقتي بماينكرافت منذ الصغر؛ كنت أحب اللعبة وأقضي فيها وقتاً طويلاً، ومع الوقت كبر عندي فضول بسيط: كيف يبرمج الناس هذه الإضافات ويصمّمون شخصيات وأفكاراً مخصصة داخل السيرفرات؟\n\nلم تكن عندي خبرة سابقة في برمجة بلوقنات ماينكرافت، فاستعنت بالذكاء الاصطناعي كوسيلة لأتعلّم كيف تشتغل Java وPaper API خطوة بخطوة، وأطبّق بنفسي بدل الاكتفاء بالمشاهدة. من هنا جاءت فكرة LiteNPC كأول تجربة حقيقية أبنيها وأختبرها داخل سيرفر فعلي.",
          en: "I grew up loving Minecraft and spending hours exploring servers. Over time, playing turned into curiosity—I wanted to know how people actually build custom plugins and mechanics inside the game.\n\nI didn't know Minecraft plugin development before this, so I used AI to learn Java and the Paper API hands-on, building and breaking things until they worked. LiteNPC came out of that curiosity as a real plugin I built and tested live on a server.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "ما هو LiteNPC؟",
          en: "What LiteNPC Is",
        },
        body: {
          ar: "LiteNPC هو بلوقن مخصص لإنشاء شخصيات NPC داخل سيرفر ماينكرافت بالطريقة التي تريدها تماماً، وجعلها تفعل ما تريد.\n\nتضع الشخصية في أي مكان في عالمك، تعطيها السكين والاسم والملابس والحركة التي تناسب فكرتك، ثم تربطها بأي أمر يشتغل بمجرد أن ينقر عليها اللاعب — سواء لفتح متجر، تسليم مكافأة، نقل اللاعب لمكان آخر، عرض القوانين، أو حتى مجرد شخصية متحركة للتزيين. البلوقن مبني بالاعتماد على الباكتات (PacketEvents) حتى تبقى الشخصيات خفيفة جداً على السيرفر بدون أي ثقل.",
          en: "LiteNPC is a dedicated plugin for creating custom NPCs however you want and making them do whatever you want.\n\nYou place an NPC anywhere in your world, customize its skin, nametag, holograms, gear, pose, and animations, and wire it to run any command on click—whether that's opening a shop, giving daily rewards, teleporting players, showing server rules, or just acting as an animated character in your lobby. Under the hood, it's packet-based (using PacketEvents) so you can place NPCs freely without dragging down server performance.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "كيف تنشئ شخصيتك وتتحكم بها؟ (شرح الأوامر)",
          en: "Creating & Customizing NPCs (Commands)",
        },
        body: {
          ar: "التحكم بالكامل يتم من داخل اللعبة عبر الأمر /npc (أو /litenpc)، لتبني شخصيتك في ثوانٍ:\n\n1. إنشاء الشخصية وتحديد مكانها:\n/npc create — إنشاء NPC جديد في موقعك\n/npc select — تحديد الشخصية التي تريد التعديل عليها\n/npc list / tp / movehere / remove — عرض كل الشخصيات، الانتقال إليها، نقلها لمكانك، أو حذفها\n\n2. تشكيلها كما تريد:\n/npc skin — وضع أي سكين لاعب\n/npc rename — تغيير الاسم (يدعم الألوان، المسافات، واللغة العربية)\n/npc addline و /npc clearlines — إضافة أو مسح سطور هولوغرام فوق الشخصية\n/npc equip — إلباسها دروعاً أو وضع أداة في يدها\n\n3. جعلها تتفاعل وتفعل ما تريد:\n/npc cmd — ربط النقر على الشخصية بأي أمر (يُنفّذ من اللاعب أو من الكونسول)\n/npc lookclose — جعلها تلتفت وتتابع اللاعب بنظرها\n/npc pose و /npc anim — تغيير الوضعية وتشغيل الحركات\n/npc seat-offset — ضبط جلوسها في المكان الذي تحدده\n/npc reload — تحديث الإعدادات مباشرة دون إعادة تشغيل السيرفر",
          en: "Everything is managed right from in-game chat using /npc (or /litenpc), so you can build an NPC in seconds:\n\n1. Spawn & Manage:\n/npc create — spawn a new NPC where you stand\n/npc select — select an NPC to customize\n/npc list / tp / movehere / remove — list NPCs, teleport to one, move it to you, or delete it\n\n2. Style It Your Way:\n/npc skin — apply any player skin\n/npc rename — set the name (supports colors, spaces, and Arabic text)\n/npc addline & /npc clearlines — stack or clear hologram lines above it\n/npc equip — equip armor or held items\n\n3. Make It Do What You Want:\n/npc cmd — bind any click command (runs as the player or from console)\n/npc lookclose — make it look toward nearby players\n/npc pose & /npc anim — change poses and trigger animations\n/npc seat-offset — adjust sitting height on a virtual seat\n/npc reload — reload configs live without restarting",
        },
      },
      {
        type: "text",
        heading: {
          ar: "أمثلة لشخصيات تم بناؤها بالبلوقن",
          en: "Examples Built with LiteNPC",
        },
        body: {
          ar: "هذه أربع لقطات من داخل السيرفر توضّح كيف يمكنك استخدام نفس البلوقن لبناء أفكار مختلفة حسب حاجة سيرفرك:",
          en: "Here are four in-game examples showing how the same plugin can be customized for completely different roles on a server:",
        },
      },
      {
        type: "image",
        src: "/projects/litenpc-1-shop.jpg",
        caption: {
          ar: "مثال 1: تحويل الـ NPC إلى مدخل لمتجر السيرفر بسكين مخصص واسم ملوّن وأمر فتح المتجر عند النقر.",
          en: "Example 1: An NPC set up as a server shop entrance with a custom skin, colored name, and click command.",
        },
      },
      {
        type: "image",
        src: "/projects/litenpc-2-daily.jpg",
        caption: {
          ar: "مثال 2: شخصية للمكافآت اليومية داخل المنطقة الآمنة، مخصصة بالكامل بأوامر الشات.",
          en: "Example 2: A Daily Rewards NPC placed in the Safe Zone, configured entirely via in-game commands.",
        },
      },
      {
        type: "image",
        src: "/projects/litenpc-3-rtp.jpg",
        caption: {
          ar: "مثال 3: شخصية للتنقل العشوائي في الخريطة باسم عربي يحتوي على مسافات مربوط بأمر التنقل.",
          en: "Example 3: A random-teleport NPC using an Arabic spaced nametag wired to a teleport command.",
        },
      },
      {
        type: "image",
        src: "/projects/litenpc-4-rules.jpg",
        caption: {
          ar: "مثال 4: شخصية ترحيبية في الخارج تعرض القوانين والأوامر للاعبين الجدد عند الضغط عليها.",
          en: "Example 4: An outdoor welcome NPC that displays rules and commands to new players on click.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "جرّب البلوقن بنفسك",
          en: "Try It Yourself",
        },
        body: {
          ar: "المشروع مفتوح المصدر على GitHub. إذا كان لديك سيرفر Paper، يكفي تثبيت PacketEvents وإضافة ملف LiteNPC في مجلد plugins لتبدأ بإنشاء شخصياتك فوراً عبر /npc.\n\nرابط GitHub:\nhttps://github.com/abderahmanedev/litenpc-plugin",
          en: "The plugin is open source on GitHub. If you run a Paper server, just install PacketEvents, drop LiteNPC into your plugins folder, and start creating your own NPCs with /npc.\n\nGitHub Repository:\nhttps://github.com/abderahmanedev/litenpc-plugin",
        },
      },
    ],
  },
  {
    id: "autoxrayshield",
    slug: "autoxrayshield",
    index: "03",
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
    badges: [
      { label: "PAPER", value: "1.21+", color: "cyan" },
      { label: "DETECTION", value: "HEURISTIC ENGINE", color: "red" },
      { label: "JAVA", value: "21+", color: "amber" },
      { label: "ALERTS", value: "ASYNC STAFF", color: "emerald" },
    ],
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
    image: "/projects/xray-card.jpg",
    detailImage: "/projects/xray-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
  },
  {
    id: "brandhud",
    slug: "brandhud",
    index: "04",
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
    githubUrl: "https://github.com/abderahmanedev/brand-hud",
    badges: [
      { label: "PAPER", value: "1.21+", color: "cyan" },
      { label: "JAVA", value: "21+", color: "amber" },
      { label: "INTEGRATIONS", value: "LUCKPERMS & PAPI", color: "indigo" },
      { label: "GITHUB", value: "SOURCE CODE", color: "red", href: "https://github.com/abderahmanedev/brand-hud" },
    ],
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
    image: "/projects/BrandHUD-card.jpg",
    detailImage: "/projects/BrandHUD-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
    caseStudy: [
      {
        type: "text",
        heading: {
          ar: "لماذا بنيت BrandHUD؟",
          en: "Why I Built BrandHUD",
        },
        body: {
          ar: "في أغلب سيرفرات ماينكرافت، تجد نفسك مضطراً لتثبيت 4 أو 5 بلوقنات منفصلة فقط لتنظيم واجهة السيرفر: واحد لقائمة الـ Tab، وآخر للـ Scoreboard، وثالث للأسماء فوق الرؤوس، ورابع لتنسيق الشات والنيك نيم — والنتيجة تعارضات في الألوان وثقل غير ضروري.\n\nبنيت BrandHUD ليكون بلوقن واحداً خفيفاً يجمع هوية السيرفر بالكامل في مكان واحد، مع تحكم كامل من ملف config.yml دون أن يضغط على السيرفر حتى مع عشرات اللاعبين المتصلين في نفس الوقت.",
          en: "On most Minecraft servers, you end up stacking four or five separate plugins just to handle basic server UI—one for the Tab list, another for the Scoreboard, another for above-head nametags, and another for chat formatting and nicknames. That usually leads to formatting conflicts and unnecessary overhead.\n\nI built BrandHUD to unify a server's entire visual identity into a single lightweight Paper plugin, configurable from one clean config.yml without hurting server performance even with dozens of players online.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "ماذا يوفّر البلوقن؟",
          en: "What It Handles",
        },
        body: {
          ar: "البلوقن مبني بلغة Java 21 وAdventure API، ويرتبط تلقائياً مع LuckPerms وPlaceholderAPI إذا كانت مثبتة على السيرفر، ليعطي صاحب السيرفر تحكماً كاملاً في:\n\n• قائمة الـ Tab: ترويسة وتذييل مخصصان، عرض الرتب بالألوان، عدد المتصلين، الـ TPS، والبنق الخاص بكل لاعب.\n• الـ Scoreboard الجانبي: عرض معلومات اللاعب (الرتبة، الرصيد، وقت اللعب، وعنوان السيرفر) مع إمكانية تخصيص كل سطر من الإعدادات.\n• الأسماء فوق الرؤوس والشات: إظهار الرتبة والاسم بشكل متناسق فوق رأس اللاعب وفي المحادثة.\n• نظام النيك نيم: السماح بتغيير الاسم الظاهر داخل السيرفر مع إمكانية كشف الاسم الحقيقي عند الحاجة.\n\nأثناء التجربة الفعلية على سيرفر SAFE ZONE، عالجنا عدة تفاصيل ميدانية مثل استبدال الرموز المخصصة التي كانت تظهر كمربعات فارغة بنصوص منسّقة نظيفة، وضبط ملف config.yml ليكون سهل التعديل دون أخطاء YAML.",
          en: "Built with Java 21 and the Adventure API, BrandHUD hooks into LuckPerms and PlaceholderAPI (as optional soft dependencies) to handle everything in one place:\n\n• Tab List: custom header and footer, colored ranks, live player count, server TPS, and per-player ping.\n• Sidebar Scoreboard: player stats (rank, balance, playtime, server IP/port) with every line customizable in config.yml.\n• Nametags & Chat: consistent rank and name formatting both above players' heads and in chat.\n• Nickname System: custom display names across Tab, chat, and nametags, with a lookup command for staff.\n\nTesting it live on the SAFE ZONE server helped iron out real-world details—like replacing broken custom font glyphs with clean styled text and keeping YAML formatting clean and easy to maintain.",
        },
      },
      {
        type: "image",
        src: "/projects/brandhud-1-live.jpg",
        caption: {
          ar: "البلوقن شغّال فعلياً على سيرفر SAFE ZONE مع 37 لاعباً وأداء 20.0 TPS؛ يظهر الـ Tab (الرتب، النيك نيم، والبنق لكل لاعب) بجانب الـ Scoreboard على اليمين.",
          en: "BrandHUD running live on the SAFE ZONE server with 37 players online at a steady 20.0 TPS—showing the Tab list (ranks, nicknames, and per-player ping) alongside the right-hand Scoreboard.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "الأوامر وطريقة الاستخدام",
          en: "Commands & Usage",
        },
        body: {
          ar: "كل شيء يُضبط من ملف config.yml داخل مجلد BrandHUD، ومعه أوامر بسيطة للاعبين والإدارة داخل اللعبة:\n\n/hud — التحكم في إظهار أو إخفاء الـ Scoreboard وإدارة إعدادات الواجهة\n/nick — تغيير الاسم الظاهر للاعب داخل السيرفر (الـ Tab، الشات، وفوق الرأس)\n/realname — معرفة اسم الحساب الحقيقي لأي لاعب يستخدم نيك نيم",
          en: "All layouts and colors are controlled from config.yml inside the BrandHUD folder, paired with straightforward in-game commands:\n\n/hud — toggle the sidebar scoreboard and manage HUD display settings\n/nick — set a custom display name across Tab, chat, and nametags\n/realname — check the original username behind any nicknamed player",
        },
      },
      {
        type: "text",
        heading: {
          ar: "جرّب البلوقن على سيرفرك",
          en: "Try It on Your Server",
        },
        body: {
          ar: "المشروع مفتوح المصدر على GitHub. يكفي وضع ملف البلوقن داخل مجلد plugins في سيرفر Paper، وتعديل سطور config.yml باسم سيرفرك وألوانك، ويعمل مباشرة (ومع LuckPerms وPlaceholderAPI تلقائياً إن كانت موجودة).\n\nرابط GitHub:\nhttps://github.com/abderahmanedev/brand-hud",
          en: "BrandHUD is open source on GitHub. Drop the jar into your Paper server's plugins folder, customize config.yml with your own branding, and it works out of the box—automatically picking up LuckPerms and PlaceholderAPI when installed.\n\nGitHub Repository:\nhttps://github.com/abderahmanedev/brand-hud",
        },
      },
    ],
  },
  {
    id: "holobuild",
    slug: "holobuild",
    index: "05",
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
    githubUrl: "https://github.com/abderahmanedev/holobuild-mod",
    badges: [
      { label: "FABRIC", value: "26.3", color: "cyan" },
      { label: "SIDE", value: "CLIENT-ONLY", color: "emerald" },
      { label: "FORMAT", value: ".LITEMATIC", color: "indigo" },
      { label: "GITHUB", value: "SOURCE CODE", color: "red", href: "https://github.com/abderahmanedev/holobuild-mod" },
    ],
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
    image: "/projects/Holobuild-card.jpg",
    detailImage: "/projects/Holobuild-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
    caseStudy: [
      {
        type: "text",
        heading: {
          ar: "لماذا بنيت HoloBuild؟",
          en: "Why I Built HoloBuild",
        },
        body: {
          ar: "بناء المباني الكبيرة أو المزارع المعقدة في سرفايفل ماينكرافت يأخذ وقتاً طويلاً، وغالباً ما تضيع في الحسابات أو تكتشف خطأ في طبقة قديمة بعد أن تكون قد بنيت فوقها. في المقابل، بعض مودات المخططات الشهيرة تكون معقّدة في إعداداتها أو تتأخر في التحديث للإصدارات الجديدة.\n\nبنيت HoloBuild ليكون مساعد بناء خفيفاً يعمل من جهة اللاعب فقط (Client-Side) على Fabric 26.3: يقرأ ملفات .litematic مباشرة ويعرض لك المبنى كهولوغرام ثلاثي الأبعاد في العالم، ويأتي أيضاً بمزارع ومبانٍ جاهزة مدمجة (Built-in Farms & XP) حتى تبدأ البناء فوراً.",
          en: "Building large structures or complex survival farms in Minecraft takes hours, and one miscounted block early on can throw off an entire floor. Existing schematic mods can also feel overloaded or lag behind newer game versions.\n\nI built HoloBuild as a lightweight client-side Fabric 26.3 building assistant: it loads .litematic schematics directly as an in-world 3D hologram, and also ships with built-in survival and XP farms so you can start placing right away.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "كيف تتعامل مع المود؟ (الواجهة، العصا، والاختصارات)",
          en: "How It Works (Manager, Wand & Keybinds)",
        },
        body: {
          ar: "كل شيء مضبوط لتتحكم في المخطط بسرعة دون الخروج من جو اللعب:\n\n• مدير المخططات (زر M): استعراض ملفات .litematic أو المزارع الجاهزة، ضبط نقطة الأصل (Origin)، تدوير وعكس المبنى، وتعديل الشفافية ومدى الرؤية.\n• عصا التموضع (Placement Wand — زر V): باستخدام عصا عادية (Stick) يمكنك تحريك المخطط وتثبيته مباشرة (RClick للتثبيت، Alt+Scroll للإزاحة الدقيقة، وShift+LClick لتغيير الوضع).\n• البناء طبقة بطبقة (زر L وPage Up / Page Down): عرض المبنى كاملاً أو طبقة واحدة فقط، مع التقدّم التلقائي للطبقة التالية عند اكتمالها.\n• قائمة المواد وSmart Pick (زر G): عرض البلوكات المتبقية للطبقة الحالية مع أداة اختيار ذكي تنتقل تلقائياً للبلوكة المطلوبة في شريط الأدوات.\n• إخفاء/إظهار الهولوغرام (زر H): لإخفاء النموذج مؤقتاً بضغطة واحدة لمعاينة بنائك الحقيقي.\n\nأثناء تطوير المود على إصدار 26.3 واجهت مشاكل تقنية حقيقية في نظام الرسم الجديد للعبة (مثل خطأ خطوط الشفافية في OIT pipelines) ومشكلة التبديل بين عدة مخططات، وتم إصلاحها حتى صار المود يعرض مباني تتجاوز 25 ألف بلوكة بسلاسة.",
          en: "Everything is designed so you can position and follow large builds without getting buried in menus:\n\n• Blueprint Manager (M): browse your .litematic files or built-in farms, set the build origin, rotate/mirror the structure, and tune hologram opacity and render radius.\n• Placement Wand (V): hold a regular stick to move and align the hologram live (Right-Click to snap, Alt+Scroll to nudge, Shift+Left-Click to switch modes).\n• Layer-by-Layer Mode (L & Page Up / Page Down): toggle between the full hologram and single layers, with optional auto-advance as you finish each layer.\n• Live Materials List & Smart Pick (G): tracks remaining blocks for the active layer and helps pick the right block straight from your hotbar.\n• Quick Toggle (H): hide or show the hologram anytime to inspect your actual build.\n\nBuilding this for Minecraft 26.3 meant solving real rendering bugs—including transparency pipeline crashes (lines_translucent in OIT pipelines) and multi-schematic switching issues—until it could smoothly render 25,000+ block builds.",
        },
      },
      {
        type: "image",
        src: "/projects/holobuild-1-manager.jpg",
        caption: {
          ar: "شاشة HoloBuild Blueprint Manager: قائمة ملفات .litematic وتبويب المزارع الجاهزة، مع تحكم كامل في الإحداثيات، التدوير، الشفافية، وقائمة المواد.",
          en: "The HoloBuild Blueprint Manager: browse .litematic files or built-in farms, adjust coordinates, rotation, mirror, opacity, and HUD options.",
        },
      },
      {
        type: "image",
        src: "/projects/holobuild-2-hud.jpg",
        caption: {
          ar: "أثناء البناء الفعلي: شريط التقدم في الأعلى (نسبة الطبقة والمبنى كامل)، قائمة المواد المطلوبة للطبقة على اليمين، وأوامر عصا التحريك في الأسفل.",
          en: "Live building view: layer and total progress HUD at the top, active layer materials list on the right, and Placement Wand controls at the bottom.",
        },
      },
      {
        type: "image",
        src: "/projects/holobuild-3-preview.jpg",
        caption: {
          ar: "منظور نظيف للهولوغرام ثلاثي الأبعاد لمبنى ياباني (51×42×57 — 25,862 بلوكة) مع تمييز البلوكات الخاطئة بالأحمر ومواقع الصناديق بالأصفر.",
          en: "Clean 3D hologram preview of a 51×42×57 Japanese house (25,862 blocks), highlighting misplaced blocks in red and container placements in yellow.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "جرّب المود بنفسك",
          en: "Try It Yourself",
        },
        body: {
          ar: "المود يعمل من جهة اللاعب فقط (Client-Side) على Fabric 26.3، يكفي وضعه في مجلد mods وإضافة ملفات .litematic في مجلد المخططات ثم الضغط على M لبدء البناء.\n\nرابط GitHub:\nhttps://github.com/abderahmanedev/holobuild-mod",
          en: "HoloBuild runs completely client-side on Fabric 26.3. Drop it into your mods folder, add your .litematic files, and press M in-game to start building.\n\nGitHub Repository:\nhttps://github.com/abderahmanedev/holobuild-mod",
        },
      },
    ],
  },
  {
    id: "chestmemory",
    slug: "chestmemory",
    index: "06",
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
    githubUrl: "https://github.com/abderahmanedev/chest-memory-mod",
    badges: [
      { label: "FABRIC", value: "26.3", color: "cyan" },
      { label: "SIDE", value: "CLIENT-ONLY", color: "emerald" },
      { label: "JAVA", value: "25", color: "amber" },
      { label: "GITHUB", value: "SOURCE CODE", color: "red", href: "https://github.com/abderahmanedev/chest-memory-mod" },
    ],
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
    image: "/projects/ChestMemory-card.jpg",
    detailImage: "/projects/chestmemory-hero.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
    caseStudy: [
      {
        type: "text",
        heading: {
          ar: "من أين جاءت فكرة ChestMemory؟",
          en: "Why I Built ChestMemory",
        },
        body: {
          ar: "أي لاعب سرفايفل في ماينكرافت مرّ بنفس الموقف المزعج: بعد بضعة أيام من اللعب تتراكم الصناديق في القاعدة، وتضيع دقائق في فتح 10 أو 15 صندوقاً فقط لتتذكّر أين وضعت الريدستون أو الحديد.\n\nالمودات الضخمة لأنظمة التخزين تتطلب تثبيتها على السيرفر نفسه ولا تشتغل على سيرفرات السرفايفل العادية. لذلك فكرت في بناء مود خفيف يعمل من جهة اللاعب فقط (Client-Side) عبر Fabric؛ يحفظ تلقائياً محتوى كل صندوق تفتحه، ثم يدلّك عليه في ثوانٍ متى احتجته دون الحاجة لأي تعديل على السيرفر.",
          en: "Every survival Minecraft player knows the annoyance of having a base full of chests and opening ten of them just to remember where you threw your Iron or Redstone.\n\nBig storage mods require server-side installation and don't work on regular survival servers. I wanted a lightweight client-side Fabric mod that quietly remembers what's inside every container you open and points you right back to it whenever you need something—no server plugins required.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "كيف يعمل المود وطريقة استخدامه",
          en: "How It Works & Controls",
        },
        body: {
          ar: "المود مبني لإصدار Fabric 26.3 باستخدام Java 25، ويخزّن بيانات الصناديق محلياً لكل عالم أو سيرفر بشكل منفصل حتى لا تختلط أغراضك بين العوالم:\n\n• التذكّر التلقائي: بمجرد فتح أي صندوق أو حاوية، يسجّل المود محتوياتها وموقعها تلقائياً.\n• زر I (فتح شاشة البحث): يعرض كل الأغراض المحفوظة مع الكمية الإجمالية وعدد الصناديق والمسافة، مع أزرار فرز سريعة (All Items، Nearest First، Most Quantity، Enchanted، وRemembered Chests).\n• التوجيه ثلاثي الأبعاد: عند اختيار أي غرض، يُضاء أقرب صندوق بالأصفر مع خط توجيه واضح، وبقية الصناديق التي تحتوي نفس الغرض بالأزرق السماوي مع عرض المسافة والكمية فوق كل صندوق.\n• زر P (إلغاء التحديد): لإخفاء الإطارات وشريط التتبّع العلوي فور أخذ الغرض، مع دعم إعدادات Mod Menu.",
          en: "Built for Minecraft Fabric 26.3 with Java 25, ChestMemory stores container data locally per world and per server so your inventories never mix:\n\n• Automatic Capture: simply open any chest or container and the mod records its contents and coordinates.\n• Press I (Storage Search): opens a searchable list of all remembered items with total quantity, chest count, and distance, plus quick tabs (All Items, Nearest First, Most Quantity, Enchanted, and Remembered Chests).\n• 3D World Highlighting: clicking an item outlines the nearest matching chest in yellow with a tracer line, highlights other matching chests in cyan, and displays live distance and item count above each one.\n• Press P (Clear Highlight): instantly clears active outlines and the top HUD tracker once you've grabbed what you needed, alongside full Mod Menu settings support.",
        },
      },
      {
        type: "image",
        src: "/projects/chestmemory-2-search.jpg",
        caption: {
          ar: "واجهة البحث (زر I): تعرض جميع الأغراض المحفوظة من الصناديق التي فتحتها، مع الكمية وعدد الصناديق والمسافة وفرز فوري.",
          en: "The Storage Search screen (I): lists every remembered item across your containers with total counts, chest counts, distance, and quick filters.",
        },
      },
      {
        type: "image",
        src: "/projects/chestmemory-2-highlight.jpg",
        caption: {
          ar: "بعد اختيار Redstone Dust: يظهر شريط الحالة في الأعلى، ويتم تحديد أقرب صندوق بالأصفر مع خط توجيه وبقية الصناديق بالأزرق السماوي مع الكمية والمسافة.",
          en: "After selecting Redstone Dust: the top HUD shows total count and nearest distance, outlining the closest chest in yellow with a tracer line and secondary chests in cyan.",
        },
      },
      {
        type: "text",
        heading: {
          ar: "جرّب المود بنفسك",
          en: "Try It Yourself",
        },
        body: {
          ar: "المود مفتوح المصدر على GitHub ويعمل في اللعب الفردي وعلى السيرفرات الأونلاين لأنه Client-Side بالكامل. ضعه داخل مجلد mods مع Fabric، افتح صناديقك كالمعتاد، ثم اضغط I للبحث.\n\nرابط GitHub:\nhttps://github.com/abderahmanedev/chest-memory-mod",
          en: "ChestMemory is open source on GitHub and works in both singleplayer and multiplayer servers since it runs purely client-side. Drop it into your Fabric mods folder, open your chests normally, and press I to search.\n\nGitHub Repository:\nhttps://github.com/abderahmanedev/chest-memory-mod",
        },
      },
    ],
  },
  {
    id: "safezonemap",
    slug: "safezonemap",
    index: "07",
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
    badges: [
      { label: "LOADER", value: "FABRIC API", color: "indigo" },
      { label: "LAYERS", value: "SURFACE + CAVES", color: "emerald" },
      { label: "JAVA", value: "21+", color: "amber" },
      { label: "RADAR", value: "ENTITY MARKERS", color: "cyan" },
    ],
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
    detailImage: "/projects/SafeZoneMap.jpg", // 16:9 detail hero (set null to hide, or omit to use image)
    liveUrl: "",
    repoUrl: "",
  },
];
