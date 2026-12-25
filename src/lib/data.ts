export type Locale = "en" | "fa";

export const SITE_URL = "https://amirmahdinourkazemi.dev";

export const SOCIAL_LINKS = {
  github: "https://github.com/AmirmahdiNourkazemi",
  linkedin: "https://www.linkedin.com/in/amirmahdi-nourkazemi-04613023a/",
  instagram: "https://instagram.com/amirfluts",
  telegram: "https://t.me/Amnk80",
  email: "nourkazemi80@gmail.com",
  pubDevNumeric: "https://pub.dev/packages/numeric_selector",
  pubDevNav: "https://pub.dev/packages/animated_botton_navigation",
};

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: { en: string; fa: string };
  type: { en: string; fa: string };
  period: { en: string; fa: string };
  summary: { en: string; fa: string };
  highlights: { en: string[]; fa: string[] };
  tech: string[];
}

export interface AppItem {
  id: string;
  name: { en: string; fa: string };
  category: "kotlin" | "flutter";
  platformLabel: { en: string; fa: string };
  tagline: { en: string; fa: string };
  description: { en: string; fa: string };
  highlights: string[];
  playStoreUrl?: string;
  myketUrl?: string;
  bazaarUrl?: string;
  websiteUrl?: string;
  githubUrl?: string;
  statusLabel: { en: string; fa: string };
  gradient: string;
  iconBg: string;
  image: string;
}

export interface OpenSourceItem {
  id: string;
  name: string;
  kind: { en: string; fa: string };
  description: { en: string; fa: string };
  stars?: number;
  language: string;
  githubUrl: string;
  pubDevUrl?: string;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: { en: string; fa: string };
  caption: { en: string; fa: string };
  items: string[];
}

export const MARQUEE_STACK = [
  "Flutter",
  "Dart",
  "Kotlin",
  "Jetpack Compose",
  "Android Telecom",
  "Flutter Flame",
  "Clean Architecture",
  "BLoC",
  "Riverpod",
  "Coroutines & Flow",
  "Material 3",
  "WebSockets",
  "Firebase",
  "GitHub Actions",
  "CI/CD",
  "Health Connect",
  "WorkManager",
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "vada-ft",
    index: "01",
    company: "VADA House of Mobile",
    role: {
      en: "Mobile Engineer · Android Native & Flutter",
      fa: "مهندس موبایل · اندروید نیتیو و فلاتر",
    },
    type: { en: "Full-time", fa: "تمام‌وقت" },
    period: { en: "Sep 2023 – Present", fa: "شهریور ۱۴۰۲ – اکنون" },
    summary: {
      en: "Leading end-to-end engineering across 6 production mobile apps with 500K+ combined installs across multiple languages.",
      fa: "هدایت توسعه صفر تا صد ۶ اپلیکیشن پروداکشن موبایل با بیش از ۵۰۰ هزار نصب مجموعی برای مخاطبان چندزبانه.",
    },
    highlights: {
      en: [
        "Shipped 6 production apps to Google Play reaching 500K+ combined installs — from architecture to release.",
        "Built a full system-replacement dialer in native Kotlin using Android Telecom (InCallService, ConnectionService, RoleManager) with lock-screen UI and dual-SIM support.",
        "Architected real-time location handling with foreground services and WebSockets, lifting user satisfaction by ~40%.",
        "Integrated biometrics, Google Sign-In, and Google Play Billing, boosting auth and payment success by ~30%.",
        "Cut app size by ~30% via native platform channels and sped up queries by ~35% with relational data modeling.",
        "Automated GitHub Actions CI/CD pipelines with Firebase.",
      ],
      fa: [
        "انتشار ۶ اپلیکیشن پروداکشن در گوگل پلی با بیش از ۵۰۰ هزار نصب مجموعی — از طراحی معماری تا عرضه.",
        "ساخت دایلر جایگزین سیستم با کاتلین نیتیو و Android Telecom شامل InCallService، ConnectionService، RoleManager، رابط صفحه قفل و دو سیم‌کارت.",
        "معماری ردیابی موقعیت مکانی بلادرنگ با Foreground Services و WebSockets و افزایش ~۴۰٪ رضایت کاربران.",
        "یکپارچه‌سازی بیومتریک، ورود با گوگل و پرداخت گوگل پلی با افزایش ~۳۰٪ نرخ موفقیت.",
        "کاهش ~۳۰٪ حجم اپلیکیشن با Platform Channels و بهبود ~۳۵٪ سرعت کوئری‌ها با مدل‌سازی رابطه‌ای.",
        "اتوماسیون پایپ‌لاین‌های CI/CD با GitHub Actions و Firebase.",
      ],
    },
    tech: [
      "Flutter",
      "Kotlin",
      "Jetpack Compose",
      "Android Telecom",
      "WebSockets",
      "Firebase",
      "GitHub Actions",
    ],
  },
  {
    id: "smartfunding",
    index: "02",
    company: "Smartfunding",
    role: { en: "Flutter Developer", fa: "توسعه‌دهنده فلاتر" },
    type: { en: "Full-time", fa: "تمام‌وقت" },
    period: { en: "Aug 2024 – Present", fa: "مرداد ۱۴۰۳ – اکنون" },
    summary: {
      en: "Building production fintech experiences in Flutter with resilient architecture and crisp interactions.",
      fa: "توسعه تجربه‌های پروداکشن فین‌تک با فلاتر، معماری پایدار و تعاملات کاربری روان.",
    },
    highlights: {
      en: [
        "Developing core mobile features in Flutter with a focus on clean architecture, maintainability, and smooth UX.",
        "Partnering closely with product and backend teams to deliver reliable, scalable releases.",
      ],
      fa: [
        "توسعه ویژگی‌های اصلی موبایل در فلاتر با تمرکز بر معماری تمیز، نگهداری‌پذیری و تجربه کاربری روان.",
        "همکاری نزدیک با تیم‌های محصول و بک‌اند برای تحویل نسخه‌های پایدار و مقیاس‌پذیر.",
      ],
    },
    tech: ["Flutter", "Dart", "Clean Architecture", "REST APIs"],
  },
  {
    id: "vada-pt",
    index: "03",
    company: "VADA House of Mobile",
    role: { en: "Flutter Developer", fa: "توسعه‌دهنده فلاتر" },
    type: { en: "Part-time", fa: "پاره‌وقت" },
    period: { en: "Aug 2023 – Oct 2023", fa: "مرداد ۱۴۰۲ – مهر ۱۴۰۲" },
    summary: {
      en: "Contributed to production Flutter apps with polished UI flows and REST API integrations.",
      fa: "مشارکت در توسعه اپلیکیشن‌های پروداکشن فلاتر با رابط کاربری دقیق و اتصال REST APIها.",
    },
    highlights: {
      en: [
        "Contributed to Flutter-based mobile product development and shipped production UI and API integrations.",
      ],
      fa: [
        "مشارکت در توسعه محصولات موبایل فلاتری و تحویل رابط کاربری و یکپارچه‌سازی APIهای پروداکشن.",
      ],
    },
    tech: ["Flutter", "Dart", "State Management", "REST APIs"],
  },
  {
    id: "cinuv",
    index: "04",
    company: "CINUV",
    role: { en: "Flutter Developer", fa: "توسعه‌دهنده فلاتر" },
    type: { en: "Contract", fa: "قراردادی" },
    period: { en: "Aug 2022 – Aug 2023", fa: "مرداد ۱۴۰۱ – مرداد ۱۴۰۲" },
    summary: {
      en: "Developed the CINVU Plus mobile conferencing and office communication app.",
      fa: "توسعه اپلیکیشن سازمانی ارتباط و کنفرانس CINVU Plus.",
    },
    highlights: {
      en: [
        "Built and maintained the CINVU Plus mobile app — an enterprise office and conferencing platform for multimedia teams.",
      ],
      fa: [
        "ساخت و نگهداری اپلیکیشن CINVU Plus — پلتفرم ارتباطی و کنفرانس سازمانی برای تیم‌های چندرسانه‌ای.",
      ],
    },
    tech: ["Flutter", "Dart", "State Management", "REST APIs"],
  },
];

export const PRODUCTION_APPS: AppItem[] = [
  {
    id: "kam-calorie",
    name: { en: "Cam Calorie", fa: "کم کالری" },
    category: "kotlin",
    platformLabel: { en: "Kotlin · Compose", fa: "کاتلین · کامپوز" },
    tagline: {
      en: "AI Nutrition & Health Tracker",
      fa: "ردیاب تغذیه و سلامت هوشمند",
    },
    description: {
      en: "Smart calorie and nutrition tracking app featuring Health Connect sync, background WorkManager scheduling, and clean MVVM architecture.",
      fa: "اپلیکیشن هوشمند ردیابی کالری و تغذیه با همگام‌سازی Health Connect، زمان‌بندی پس‌زمینه WorkManager و معماری MVVM.",
    },
    highlights: ["Health Connect", "WorkManager", "Koin", "MVVM"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.vada.kalorikam&hl=en",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-orange-500/20 via-amber-500/10 to-transparent",
    iconBg: "from-orange-500 to-amber-600",
    image: "/images/apps/kam-calorie.png",
  },
  {
    id: "ham-calorie",
    name: { en: "Ham Calorie", fa: "همکالری" },
    category: "flutter",
    platformLabel: { en: "Flutter · BLoC", fa: "فلاتر · BLoC" },
    tagline: {
      en: "AI Calorie & Nutrition Counter",
      fa: "کالری‌شمار هوشمند با هوش مصنوعی",
    },
    description: {
      en: "Solo-built AI food-recognition & nutrition app with offline-first ObjectBox storage, Dio networking, Clean Architecture, and automated GitHub Actions CI/CD.",
      fa: "اپلیکیشن کالری‌شمار هوشمند با تشخیص غذا از طریق دوربین، ذخیره‌سازی آفلاین ObjectBox، لایه شبکه Dio، معماری تمیز و CI/CD خودکار با GitHub Actions.",
    },
    highlights: ["Clean Arch", "BLoC", "ObjectBox", "CI/CD"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.devgroup.smartcalorie&hl=en_US",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/smart-calorie",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    iconBg: "from-emerald-500 to-teal-600",
    image: "/images/apps/ham-calorie.png",
  },
  {
    id: "siklet",
    name: { en: "Siklet", fa: "سیکلت" },
    category: "flutter",
    platformLabel: { en: "Android · Mobile", fa: "اندروید · موبایل" },
    tagline: {
      en: "Motorcycle Riders Social Club",
      fa: "کلاب و شبکه اجتماعی موتورسیکلت‌سواران",
    },
    description: {
      en: "Social club and community platform built for motorcycle riders to connect, share experiences, and organize group rides.",
      fa: "کلاب و پلتفرم اجتماعی برای موتورسیکلت‌سواران جهت آشنایی، اشتراک‌گذاری تجربه و هماهنگی رایدهای گروهی.",
    },
    highlights: ["Social Club", "Group Rides", "Real-time", "Mobile UX"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.vada.motoryar&hl=en_US",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-blue-600/20 via-cyan-500/10 to-transparent",
    iconBg: "from-blue-600 to-cyan-500",
    image: "/images/apps/siklet.png",
  },
  {
    id: "zangam",
    name: { en: "Zangam Dialer", fa: "دایلر زنگم" },
    category: "kotlin",
    platformLabel: { en: "Kotlin · Telecom", fa: "کاتلین · Telecom" },
    tagline: {
      en: "Native Caller ID & System Dialer",
      fa: "شناسه تماس و دایلر نیتیو سیستم",
    },
    description: {
      en: "Full system-replacement dialer engineered with InCallService, ConnectionService, lock-screen call UI, and dual-SIM support.",
      fa: "دایلر جایگزین سیستم با InCallService، ConnectionService، رابط صفحه قفل و پشتیبانی از دو سیم‌کارت.",
    },
    highlights: ["InCallService", "ConnectionService", "Dual-SIM", "Clean Arch"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.vada.callmanager",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/caller-id",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-indigo-500/20 via-blue-500/10 to-transparent",
    iconBg: "from-indigo-500 to-blue-600",
    image: "/images/apps/zangam.png",
  },
  {
    id: "planto",
    name: { en: "Planto", fa: "پلانتو" },
    category: "flutter",
    platformLabel: { en: "Flutter · Android", fa: "فلاتر · اندروید" },
    tagline: {
      en: "Visual Plant Care Assistant",
      fa: "دستیار هوشمند نگهداری گیاهان",
    },
    description: {
      en: "Image-based plant identification and care companion with localized flows and expressive Flutter UI.",
      fa: "اپلیکیشن تشخیص گیاه از طریق تصویر و راهنمای نگهداری با طراحی بومی‌سازی‌شده و رابط کاربری پویا.",
    },
    highlights: ["Computer Vision", "Localization", "Flutter", "Animations"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.vadaintl.turkish.planto",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-lime-500/20 via-emerald-500/10 to-transparent",
    iconBg: "from-lime-500 to-emerald-600",
    image: "/images/apps/planto.png",
  },
  {
    id: "blood-test",
    name: { en: "Blood Test Analysis", fa: "تحلیل آزمایش خون" },
    category: "flutter",
    platformLabel: { en: "Flutter · Android", fa: "فلاتر · اندروید" },
    tagline: {
      en: "Medical Lab Insights (RTL)",
      fa: "تحلیل هوشمند آزمایش (راست‌به‌چپ)",
    },
    description: {
      en: "Accessible medical lab-result analysis app built with RTL-first ergonomics and crystal-clear health summaries.",
      fa: "اپلیکیشن تحلیل نتایج آزمایش خون با طراحی کاملاً راست‌به‌چپ و نمایش شفاف شاخص‌های سلامت.",
    },
    highlights: ["RTL-first", "Medical UX", "Flutter", "REST APIs"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.globul.arabic",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-rose-500/20 via-orange-500/10 to-transparent",
    iconBg: "from-rose-500 to-orange-500",
    image: "/images/apps/blood-test.png",
  },
  {
    id: "parents",
    name: { en: "Parents Tracker", fa: "ردیاب والدین" },
    category: "flutter",
    platformLabel: { en: "Flutter · Real-time", fa: "فلاتر · بلادرنگ" },
    tagline: {
      en: "Real-Time Family Safety App",
      fa: "ردیابی امن و بلادرنگ خانواده",
    },
    description: {
      en: "Live location tracking app powered by foreground services, WebSockets, and resilient background sync.",
      fa: "اپلیکیشن ردیابی موقعیت مکانی بلادرنگ با Foreground Services، WebSockets و همگام‌سازی پایدار در پس‌زمینه.",
    },
    highlights: ["WebSockets", "Foreground Service", "Maps", "Flutter"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.devgroup.parents",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    iconBg: "from-violet-500 to-purple-600",
    image: "/images/apps/parents.png",
  },
  {
    id: "golbin",
    name: { en: "GolBin", fa: "گل‌بین" },
    category: "flutter",
    platformLabel: { en: "Flutter · Vision", fa: "فلاتر · بینایی ماشین" },
    tagline: {
      en: "Image-Based Plant Identifier",
      fa: "تشخیص گیاهان از طریق تصویر",
    },
    description: {
      en: "High-reach plant identification app combining visual recognition with smooth, effortless Flutter user flows.",
      fa: "اپلیکیشن پرمخاطب تشخیص گیاهان با ترکیب بینایی ماشین و تجربه کاربری بسیار روان در فلاتر.",
    },
    highlights: ["Image Recognition", "Flutter", "Smooth UX", "REST APIs"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.idea.dev",
    statusLabel: { en: "Live on Play", fa: "گوگل پلی" },
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    iconBg: "from-amber-500 to-orange-500",
    image: "/images/apps/golbin.png",
  },
  {
    id: "aram-e-jan",
    name: { en: "Arame Jan", fa: "آرامِ جان" },
    category: "flutter",
    platformLabel: { en: "Android · Wellness", fa: "اندروید · آرامش و مدیتیشن" },
    tagline: {
      en: "Meditation & Mindfulness App",
      fa: "اپلیکیشن مدیتیشن و مراقبه",
    },
    description: {
      en: "Calm-focused meditation and mindfulness companion designed to reduce stress, improve focus, and support balanced daily habits.",
      fa: "همراه روزانه مدیتیشن و مراقبه برای رسیدن به آرامش ذهن، کاهش استرس، افزایش تمرکز و زندگی متعادل.",
    },
    highlights: ["Meditation", "Audio Player", "Wellness UX", "Mobile"],
    websiteUrl: "https://aramejan.com/",
    myketUrl: "https://myket.ir/app/com.approagency.meditation",
    bazaarUrl: "https://cafebazaar.ir/app/com.approagency.meditation",
    statusLabel: { en: "Live", fa: "فعال" },
    gradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
    iconBg: "from-teal-500 to-cyan-600",
    image: "/images/apps/meditation.png",
  },
  {
    id: "hakem-game",
    name: { en: "Hakem — Card Game", fa: "حاکم — بازی حکم آنلاین" },
    category: "flutter",
    platformLabel: { en: "Flutter · Flame", fa: "فلاتر · Flame" },
    tagline: {
      en: "Real-Time Multiplayer Card Game",
      fa: "بازی کارتی آنلاین و لیگ رقابتی",
    },
    description: {
      en: "Fast-paced online Hokm card game powered by the Flutter Flame game engine featuring real-time multiplayer matches, animations, and competitive leagues.",
      fa: "بازی آنلاین و سریع حکم توسعه‌یافته با موتور بازی‌سازی Flutter Flame همراه با مسابقات چندنفره بلادرنگ، انیمیشن‌های روان و لیگ‌های رقابتی.",
    },
    highlights: ["Flutter Flame", "Multiplayer", "Leagues", "Game Engine"],
    myketUrl: "https://myket.ir/app/com.approagency.hakemirani",
    statusLabel: { en: "Live", fa: "فعال" },
    gradient: "from-red-500/20 via-amber-500/10 to-transparent",
    iconBg: "from-red-600 to-amber-500",
    image: "/images/apps/hakem.png",
  },
  {
    id: "tuneva",
    name: { en: "Tuneva", fa: "تیونوا" },
    category: "kotlin",
    platformLabel: { en: "Kotlin · Android", fa: "کاتلین · اندروید" },
    tagline: {
      en: "Music Player & Podcast Streaming App",
      fa: "موزیک‌پلیر و پادکست آنلاین",
    },
    description: {
      en: "Modern music and podcast streaming app for discovering songs, managing playlists, and following favorite shows with smooth background playback.",
      fa: "اپلیکیشن مدرن پخش موسیقی و پادکست برای کشف آهنگ‌ها، مدیریت پلی‌لیست‌ها و دنبال کردن پادکست‌های محبوب با پخش روان در پس‌زمینه.",
    },
    highlights: ["Audio Streaming", "Playlists", "Podcasts", "Mobile UX"],
    websiteUrl: "https://tuneva.ir/",
    myketUrl: "https://myket.ir/app/com.approagency.tuneva",
    bazaarUrl: "https://cafebazaar.ir/app/com.approagency.tuneva",
    statusLabel: { en: "Live", fa: "فعال" },
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-transparent",
    iconBg: "from-fuchsia-500 to-purple-600",
    image: "/images/apps/tuneva.png",
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    id: "numeric-selector",
    name: "numeric_selector",
    kind: { en: "pub.dev Package", fa: "پکیج pub.dev" },
    description: {
      en: "Customizable horizontal & vertical numeric selector for Flutter with smooth scrolling, step values, labels, and optional haptic feedback.",
      fa: "انتخابگر عددی افقی و عمودی سفارشی برای فلاتر با اسکرول روان، گام قابل تنظیم و بازخورد لرزشی.",
    },
    stars: 7,
    language: "Dart",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/numeric_selector",
    pubDevUrl: SOCIAL_LINKS.pubDevNumeric,
    tags: ["Flutter", "UI Package", "Haptics"],
  },
  {
    id: "animated-bottom-nav",
    name: "animated_botton_navigation",
    kind: { en: "pub.dev Package", fa: "پکیج pub.dev" },
    description: {
      en: "Animated bottom navigation bar for Flutter crafted for smooth, visually appealing transitions between tabs.",
      fa: "نوار ناوبری پایین انیمیشنی برای فلاتر با انتقال‌های نرم و جذاب بین تب‌ها.",
    },
    stars: 7,
    language: "Dart",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/animated_botton_navigation",
    pubDevUrl: SOCIAL_LINKS.pubDevNav,
    tags: ["Flutter", "Animation", "Navigation"],
  },
  {
    id: "tesla-app",
    name: "Tesla_app",
    kind: { en: "Featured UI", fa: "رابط کاربری منتخب" },
    description: {
      en: "Neumorphic Tesla companion app concept in Flutter showcasing custom animations and sleek dark UI craft.",
      fa: "کانسپت اپلیکیشن تسلا با طراحی نئومورفیک در فلاتر و انیمیشن‌های سفارشی.",
    },
    stars: 21,
    language: "Dart",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/Tesla_app",
    tags: ["Neumorphism", "Animations", "UI"],
  },
  {
    id: "crypto-ui",
    name: "cryptoUi",
    kind: { en: "Flutter Web", fa: "فلاتر وب" },
    description: {
      en: "Animated cryptocurrency web interface built with Flutter Web focusing on fluid motion and modern layout.",
      fa: "رابط کاربری وب ارزهای دیجیتال با انیمیشن‌های روان ساخته‌شده با فلاتر وب.",
    },
    stars: 15,
    language: "Dart",
    githubUrl: "https://github.com/AmirmahdiNourkazemi/cryptoUi",
    tags: ["Flutter Web", "Motion", "Responsive"],
  },
  {
    id: "bloc-clean-arch",
    name: "flutter_bloc_clean_architecture",
    kind: { en: "Architecture", fa: "معماری" },
    description: {
      en: "Reference implementation of Clean Architecture with Flutter BLoC for scalable, testable mobile apps.",
      fa: "پیاده‌سازی مرجع Clean Architecture با Flutter BLoC برای اپلیکیشن‌های مقیاس‌پذیر.",
    },
    stars: 3,
    language: "Dart",
    githubUrl:
      "https://github.com/AmirmahdiNourkazemi/flutter_bloc_clean_architecture",
    tags: ["BLoC", "Clean Arch", "SOLID"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "flutter",
    title: { en: "Flutter & Cross-Platform", fa: "فلاتر و چندپلتفرمی" },
    caption: { en: "Fluid UI & scalable state", fa: "رابط روان و مدیریت وضعیت" },
    items: [
      "Dart",
      "Flutter",
      "BLoC",
      "Riverpod",
      "GetX",
      "Clean Architecture",
      "MVVM",
      "Rive",
      "Lottie",
      "Platform Channels",
    ],
  },
  {
    id: "android",
    title: { en: "Native Android & Kotlin", fa: "اندروید نیتیو و کاتلین" },
    caption: { en: "System-level performance", fa: "کارایی در سطح سیستم" },
    items: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Coroutines",
      "Flow",
      "Hilt & Koin",
      "WorkManager",
      "Health Connect",
      "Android Telecom",
      "Foreground Services",
      "DataStore",
    ],
  },
  {
    id: "backend",
    title: { en: "Data, APIs & Real-Time", fa: "داده، API و بلادرنگ" },
    caption: { en: "Reliable sync & monetization", fa: "همگام‌سازی و پرداخت" },
    items: [
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Firebase",
      "SQL",
      "Google Play Billing",
      "Biometrics",
      "Google Sign-In",
      "Laravel",
      "Node.js",
    ],
  },
  {
    id: "devops",
    title: { en: "Architecture & Delivery", fa: "معماری و تحویل" },
    caption: { en: "Automated shipping pipelines", fa: "پایپ‌لاین‌های انتشار خودکار" },
    items: [
      "Git & GitHub",
      "GitHub Actions",
      "Codemagic",
      "CI/CD",
      "Play Console",
      "Gradle",
      "Figma",
      "Postman",
      "SOLID",
    ],
  },
];

export const UI_COPY = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      apps: "Work",
      openSource: "Open Source",
      skills: "Stack",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Mobile Software Engineer | Android · Flutter",
      nameFirst: "Amirmahdi",
      nameLast: "Nourkazemi",
      headline: "Android & Flutter Developer",
      summary:
        "I turn product ideas into production-ready mobile applications with Kotlin, Jetpack Compose, and Flutter — covering clean architecture, smooth UI and animations, APIs, performance optimization, CI/CD, and store releases.",
      ctaPrimary: "Explore Selected Work",
      ctaSecondary: "Get in Touch",
      badgeTop: "500K+ Installs",
      badgeBottom: "Flutter · Kotlin",
      bentoStats: [
        { value: "4+", label: "Years shipping mobile" },
        { value: "11+", label: "Shipped mobile apps" },
        { value: "500K+", label: "Combined installs" },
        { value: "2", label: "pub.dev packages" },
      ],
    },
    about: {
      eyebrow: "Engineering Philosophy",
      title: "Architecture meets tactile product craft",
      body: "As a Computer Engineering student and Mobile Software Engineer, I care deeply about both sides of great software: rock-solid engineering underneath and effortless, responsive motion on the surface.",
      cards: [
        {
          index: "01",
          title: "Scalable Architecture",
          text: "Clean Architecture, MVVM, BLoC, and SOLID foundations that keep growing apps fast, modular, and easy to test.",
        },
        {
          index: "02",
          title: "Native Android Depth",
          text: "Kotlin, Jetpack Compose, Foreground Services, WorkManager, and full system dialer engineering with Android Telecom.",
        },
        {
          index: "03",
          title: "Full-Lifecycle Shipping",
          text: "From Figma implementation and WebSockets to automated GitHub Actions CI/CD and production releases.",
        },
      ],
    },
    experience: {
      eyebrow: "Career",
      title: "Experience & impact",
    },
    apps: {
      eyebrow: "Selected Work",
      title: "Production apps on Google Play",
      subtitle:
        "Real-world mobile products engineered for performance, reliability, and hundreds of thousands of users.",
      filters: {
        all: "All",
        kotlin: "Kotlin / Android",
        flutter: "Flutter",
      },
      playStore: "Play Store",
      source: "GitHub",
    },
    openSource: {
      eyebrow: "Open Source",
      title: "Packages & experiments",
      subtitle:
        "Published Flutter packages on pub.dev alongside UI motion studies and architecture templates on GitHub.",
      viewCode: "Source",
      viewPackage: "pub.dev",
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Core stack & tooling",
    },
    contact: {
      eyebrow: "Connect",
      title: "Let's build something memorable.",
      subtitle:
        "Interested in mobile engineering, Flutter, Kotlin, or collaborating on an ambitious product? Leave a quick note or reach out directly.",
      copyEmail: "Copy Email",
      copied: "Copied!",
      emailMe: "Send Email",
      formNamePlaceholder: "Your name (optional)",
      formEmailPlaceholder: "Your email (optional)",
      formMessagePlaceholder: "Write a short message (optional)...",
      formSubmit: "Send Message",
      formSentHint: "Opening your email app…",
    },
    footer: {
      rights: "All rights reserved.",
      built: "Crafted with Next.js & Framer Motion",
    },
  },
  fa: {
    nav: {
      about: "درباره",
      experience: "تجربه",
      apps: "پروژه‌ها",
      openSource: "متن‌باز",
      skills: "تکنولوژی",
      contact: "تماس",
    },
    hero: {
      eyebrow: "مهندس نرم‌افزار موبایل | اندروید · فلاتر",
      nameFirst: "امیرمهدی",
      nameLast: "نورکاظمی",
      headline: "توسعه‌دهنده اندروید و فلاتر",
      summary:
        "تبدیل ایده به محصولات واقعی و پروداکشن موبایل؛ از معماری تمیز و توسعه اندروید نیتیو و فلاتر تا رابط کاربری روان، اتصال APIها، بهینه‌سازی عملکرد، CI/CD و انتشار در استورها.",
      ctaPrimary: "مشاهده پروژه‌ها",
      ctaSecondary: "ارتباط با من",
      badgeTop: "+۵۰۰ هزار نصب",
      badgeBottom: "فلاتر · کاتلین",
      bentoStats: [
        { value: "+۴", label: "سال تجربه حرفه‌ای" },
        { value: "+۱۱", label: "اپ و بازی منتشرشده" },
        { value: "+۵۰۰K", label: "نصب مجموعی" },
        { value: "۲", label: "پکیج pub.dev" },
      ],
    },
    about: {
      eyebrow: "رویکرد مهندسی",
      title: "ترکیب معماری دقیق با تجربه کاربری چشم‌نواز",
      body: "به‌عنوان دانشجوی مهندسی کامپیوتر و مهندس موبایل، به هر دو بُعد یک محصول عالی اهمیت می‌دهم: مهندسی پایدار و تمیز در لایه زیرین و انیمیشن‌ها و تعاملات روان در لایه نمایش.",
      cards: [
        {
          index: "۰۱",
          title: "معماری مقیاس‌پذیر",
          text: "به‌کارگیری Clean Architecture، MVVM، BLoC و SOLID برای ساخت اپلیکیشن‌های سریع، ماژولار و قابل تست.",
        },
        {
          index: "۰۲",
          title: "تسلط بر اندروید نیتیو",
          text: "کاتلین، Jetpack Compose، Foreground Services، WorkManager و مهندسی دایلر با Android Telecom.",
        },
        {
          index: "۰۳",
          title: "تحویل کامل محصول",
          text: "از پیاده‌سازی طرح‌های فیگما و WebSockets تا اتوماسیون CI/CD با GitHub Actions و انتشار پروداکشن.",
        },
      ],
    },
    experience: {
      eyebrow: "مسیر حرفه‌ای",
      title: "سوابق و دستاوردها",
    },
    apps: {
      eyebrow: "نمونه‌کارها",
      title: "اپلیکیشن‌های پروداکشن در گوگل پلی",
      subtitle:
        "محصولات واقعی که با تمرکز بر سرعت، پایداری و مقیاس‌پذیری برای صدها هزار کاربر منتشر شده‌اند.",
      filters: {
        all: "همه",
        kotlin: "کاتلین / اندروید",
        flutter: "فلاتر",
      },
      playStore: "گوگل پلی",
      source: "گیت‌هاب",
    },
    openSource: {
      eyebrow: "متن‌باز",
      title: "پکیج‌ها و ریپوزیتوری‌ها",
      subtitle:
        "پکیج‌های فلاتر منتشرشده در pub.dev در کنار پروژه‌های رابط کاربری و معماری در گیت‌هاب.",
      viewCode: "سورس",
      viewPackage: "pub.dev",
    },
    skills: {
      eyebrow: "توانمندی‌ها",
      title: "ابزارها و استک اصلی",
    },
    contact: {
      eyebrow: "ارتباط",
      title: "بیایید محصولی ماندگار بسازیم.",
      subtitle:
        "اگر به مهندسی موبایل، فلاتر، کاتلین یا همکاری روی یک پروژه جذاب علاقه‌مند هستید، پیام کوتاهی بنویسید یا مستقیم در تماس باشید.",
      copyEmail: "کپی ایمیل",
      copied: "کپی شد!",
      emailMe: "ارسال ایمیل",
      formNamePlaceholder: "نام شما (اختیاری)",
      formEmailPlaceholder: "ایمیل شما (اختیاری)",
      formMessagePlaceholder: "پیام کوتاه شما (اختیاری)...",
      formSubmit: "ارسال پیام",
      formSentHint: "در حال باز کردن اپلیکیشن ایمیل…",
    },
    footer: {
      rights: "تمامی حقوق محفوظ است.",
      built: "ساخته‌شده با Next.js و Framer Motion",
    },
  },
} as const;
