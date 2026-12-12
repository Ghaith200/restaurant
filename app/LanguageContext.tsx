"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

const copy = {
  en: {
    home: "Home",
    about: "About",
    services: "Services",
    portfolio: "Our Work",
    partners: "Partners",
    contact: "Contact",
    startProject: "Start a Project",
    eyebrow: "Innovation · Technology · Digital Solutions",
    headlineOne: "Building Technology.",
    headlineTwo: "Creating Possibilities.",
    intro:
      "We transform ideas into powerful digital products, innovative software solutions, and intelligent technologies that help businesses grow and succeed on the global stage.",
    startYourProject: "Start Your Project",
    exploreWork: "Explore Our Work",
    exploreServices: "Explore Our Services",
    madeInEgypt: "Made in Egypt. Built for the World.",
    sla: "SYSTEM STATUS",
    cloudNative: "Built to scale",
    dashboardLabel: "AXIVO_SYS // PROD-CLUSTER-01",
    throughput: "SYSTEM OVERVIEW",
    coreEngine: "CORE ENGINE",
    apiGateway: "Service architecture",
    dataMesh: "Data foundations",
    deployed: "Composable systems designed for real-world delivery",
    wallet: "AXIVO Systems",
    enterpriseWallet: "DELIVERY FOCUS",
    totalBalance: "Clear scope. Practical outcomes.",
    transfer: "Plan",
    scale: "Build",
    secure: "Support",
    securityReady: "Security-minded",
    zeroTrust: "Built with care",
    featureOne: "Custom Software Solutions",
    featureOneDesc: "Full-cycle architecture tailored to scale",
    featureTwo: "Modern Digital Experiences",
    featureTwoDesc: "High-speed SaaS & fluid mobile applications",
    featureThree: "Technology Built for Growth",
    featureThreeDesc: "Global resilience & reliable enterprise performance",
    footerTagline: "Innovation starts here",
    copyright: "© 2025 AXIVO Technologies. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    language: "Switch language to Arabic",
    menu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    aboutEyebrow: "About AXIVO",
    aboutHeadlineStart: "Technology That",
    aboutHeadlineEnd: "Moves Businesses Forward.",
    aboutIntro:
      "AXIVO Technologies is a software and technology powerhouse focused on transforming complex enterprise visions into resilient digital architecture. We empower organizations and forward-thinking entrepreneurs to scale through modern computing systems and engineered intelligence.",
    aboutDetail:
      "From mission-critical cloud backends to native high-throughput applications and automated workflows, we pair mathematical precision with cutting-edge engineering to build systems that anchor market leaders.",
    discoverSolutions: "Discover Our Solutions",
    viewEnterpriseSla: "View Enterprise SLA",
    uptimeSla: "Uptime SLA",
    tierOne: "Tier-1",
    zeroTrustSecurity: "Zero-Trust Security",
    globalMarkets: "Global Markets",
    aboutCoreEngine: "AXIVO CORE ENGINE // V4.8",
    liveRuntime: "LIVE RUNTIME",
    intelligentSystem: "INTELLIGENT",
    subsystem: "SUB-SYSTEM",
    aboutThroughput: "Throughput",
    latency: "Latency",
    zeroTrustAudited: "ZERO-TRUST AUDITED",
    activeNeuralEngine: "ACTIVE NEURAL ENGINE",
    predictiveWorkflows: "Predictive Workflows",
    strategicPillars: "Strategic Pillars",
    purposeHorizon: "Our Purpose & Horizon",
    locationDelivery: "EST. CAIRO, EGYPT · GLOBAL DELIVERY",
    mission: "Our Mission",
    missionBody:
      "To empower businesses with reliable, innovative, and scalable technology solutions that simplify operations and unlock new opportunities across high-velocity digital landscapes.",
    scalabilityFirst: "Scalability First",
    operationalSimplicity: "Operational Simplicity",
    vision: "Our Vision",
    visionBody:
      "To become a trusted technology partner, creating impactful digital solutions that seamlessly connect bold ideas with future computational ecosystems.",
    globalRecognition: "Global Recognition",
    longTermEquity: "Long-Term Equity",
    coreValues: "Core Values",
    engineeringRigor: "Built on Principles of Engineering Rigor",
    capability: "01. CAPABILITY",
    standard: "02. STANDARD",
    culture: "03. CULTURE",
    integrity: "04. INTEGRITY",
    innovation: "Innovation",
    innovationBody:
      "We think beyond the ordinary, challenging conventions to build high-yield advantages for our clients.",
    quality: "Quality",
    qualityBody:
      "We build with care and precision, enforcing rigorous test coverage and zero-compromise code hygiene.",
    partnership: "Partnership",
    partnershipBody:
      "We grow together with our partners, structuring every engagement as an extension of their internal leadership.",
    reliability: "Reliability",
    reliabilityBody:
      "We create technology people can trust 24/7/365, fortified against disruption and fail-safe by design.",
    aboutVisualizationLabel:
      "Three-dimensional animated visualization of an interconnected intelligent system",
    homeHeroVisualLabel:
      "AXIVO cloud systems dashboard with live performance metrics and AXIVO Pay wallet",
    partnersEyebrow: "Featured Partner",
    partnersTitle: "Stronger Together.",
    partnersIntro:
      "AXIVO is collaborating with S-uper to strengthen the app's network architecture, backend logic, system performance, and overall digital infrastructure.",
    partnersRelation: "S-uper × AXIVO",
    partnersBody:
      "Together, we are building more resilient services, smarter workflows, and scalable integrations that help S-uper deliver faster, more reliable experiences for users and providers.",
    partnersClosing: "Working together on technology for better journeys.",
    partnersEngineeringEyebrow: "Engineering the Next Layer",
    partnersEngineeringTitle: "A stronger digital foundation for S-uper.",
    partnersCapabilityNetwork: "Network Architecture",
    partnersCapabilityNetworkBody:
      "Resilient API gateways, distributed service boundaries, and event-driven integrations designed to keep S-uper connected at scale.",
    partnersCapabilityLogic: "Business Logic",
    partnersCapabilityLogicBody:
      "Modular domain models and maintainable workflows that simplify complex operations across providers, users, and digital services.",
    partnersCapabilityPerformance: "Platform Performance",
    partnersCapabilityPerformanceBody:
      "Caching, observability, and load-aware infrastructure tuned to reduce latency and sustain reliable response times under demand.",
    partnersCapabilitySecurity: "Security & Reliability",
    partnersCapabilitySecurityBody:
      "Zero-trust controls, protected service communication, automated testing, and resilient deployment pipelines for dependable operations.",
  },
  ar: {
    home: "الرئيسية",
    about: "من نحن",
    services: "الخدمات",
    portfolio: "أعمالنا",
    partners: "شركاؤنا",
    contact: "تواصل معنا",
    startProject: "ابدأ مشروعك",
    eyebrow: "ابتكار · تقنية · حلول رقمية",
    headlineOne: "نبني التكنولوجيا.",
    headlineTwo: "نصنع الإمكانيات.",
    intro:
      "نحوّل الأفكار إلى منتجات رقمية قوية وحلول برمجية مبتكرة وتقنيات ذكية تساعد الشركات على النمو والنجاح عالميًا.",
    startYourProject: "ابدأ مشروعك",
    exploreWork: "استكشف أعمالنا",
    exploreServices: "اكتشف خدماتنا",
    madeInEgypt: "صُنع في مصر. بُني للعالم.",
    sla: "حالة النظام",
    cloudNative: "مصمم للتوسع",
    dashboardLabel: "AXIVO_SYS // PROD-CLUSTER-01",
    throughput: "نظرة على النظام",
    coreEngine: "المحرك الأساسي",
    apiGateway: "هندسة الخدمات",
    dataMesh: "أسس البيانات",
    deployed: "أنظمة مرنة مصممة لتقديم نتائج عملية",
    wallet: "أنظمة أكسيفو",
    enterpriseWallet: "تركيز التنفيذ",
    totalBalance: "نطاق واضح. نتائج عملية.",
    transfer: "خطط",
    scale: "ابنِ",
    secure: "ادعم",
    securityReady: "أمان مدروس",
    zeroTrust: "بُني بعناية",
    featureOne: "حلول برمجية مخصصة",
    featureOneDesc: "هندسة متكاملة مصممة للنمو",
    featureTwo: "تجارب رقمية حديثة",
    featureTwoDesc: "منصات سحابية سريعة وتطبيقات سلسة",
    featureThree: "تقنية تدعم النمو",
    featureThreeDesc: "مرونة عالمية وأداء موثوق للمؤسسات",
    footerTagline: "الابتكار يبدأ من هنا",
    copyright: "© 2025 AXIVO Technologies. جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
    language: "Switch language to English",
    menu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    aboutEyebrow: "عن أكسيفو",
    aboutHeadlineStart: "تقنية تحرّك",
    aboutHeadlineEnd: "أعمالك نحو الأمام.",
    aboutIntro:
      "أكسيفو تكنولوجيز شركة متخصصة في البرمجيات والتقنية، تركز على تحويل رؤى المؤسسات المعقدة إلى بنية رقمية مرنة. نمكّن المؤسسات ورواد الأعمال من التوسع عبر أنظمة حوسبة حديثة وذكاء هندسي.",
    aboutDetail:
      "من الأنظمة السحابية الحيوية إلى التطبيقات عالية الأداء وسير العمل المؤتمت، نجمع بين الدقة الرياضية والهندسة المتقدمة لبناء أنظمة ترتكز عليها الشركات الرائدة.",
    discoverSolutions: "اكتشف حلولنا",
    viewEnterpriseSla: "اطّلع على اتفاقية الخدمة",
    uptimeSla: "استمرارية الخدمة",
    tierOne: "الفئة الأولى",
    zeroTrustSecurity: "أمان بانعدام الثقة",
    globalMarkets: "أسواق عالمية",
    aboutCoreEngine: "محرك أكسيفو الأساسي // V4.8",
    liveRuntime: "يعمل الآن",
    intelligentSystem: "نظام",
    subsystem: "ذكي",
    aboutThroughput: "معدل النقل",
    latency: "زمن الاستجابة",
    zeroTrustAudited: "مدقق وفق انعدام الثقة",
    activeNeuralEngine: "محرك عصبي نشط",
    predictiveWorkflows: "سير عمل تنبؤي",
    strategicPillars: "ركائزنا الاستراتيجية",
    purposeHorizon: "غايتنا وآفاقنا",
    locationDelivery: "تأسست في القاهرة، مصر · نقدم خدماتنا عالميًا",
    mission: "رسالتنا",
    missionBody:
      "تمكين الأعمال بحلول تقنية موثوقة ومبتكرة وقابلة للتوسع، لتبسيط العمليات وفتح آفاق جديدة في عالم رقمي سريع التطور.",
    scalabilityFirst: "الأولوية لقابلية التوسع",
    operationalSimplicity: "بساطة التشغيل",
    vision: "رؤيتنا",
    visionBody:
      "أن نصبح شريكًا تقنيًا موثوقًا، نصنع حلولًا رقمية مؤثرة تربط بسلاسة بين الأفكار الطموحة ومنظومات الحوسبة المستقبلية.",
    globalRecognition: "اعتراف عالمي",
    longTermEquity: "قيمة مستدامة",
    coreValues: "قيمنا الأساسية",
    engineeringRigor: "نبني على أسس هندسية دقيقة",
    capability: "٠١. القدرة",
    standard: "٠٢. الجودة",
    culture: "٠٣. الثقافة",
    integrity: "٠٤. النزاهة",
    innovation: "الابتكار",
    innovationBody: "ننظر إلى ما وراء المألوف ونتحدى الأفكار التقليدية لبناء قيمة حقيقية لعملائنا.",
    quality: "الجودة",
    qualityBody: "نبني بعناية ودقة، مع اختبارات صارمة والتزام كامل بنقاء الشيفرة البرمجية.",
    partnership: "الشراكة",
    partnershipBody: "ننمو مع شركائنا، ونجعل كل تعاون امتدادًا لفرقهم وقيادتهم الداخلية.",
    reliability: "الموثوقية",
    reliabilityBody: "نصنع تقنية يعتمد عليها في كل وقت، ومحصنة ضد الاضطرابات وموثوقة بطبيعتها.",
    aboutVisualizationLabel: "تصور ثلاثي الأبعاد متحرك لنظام ذكي مترابط",
    homeHeroVisualLabel:
      "لوحة أنظمة أكسيفو السحابية بمؤشرات أداء مباشرة ومحفظة أكسيفو للدفع",
    partnersEyebrow: "شريك مميز",
    partnersTitle: "معًا نصنع فرقًا أكبر.",
    partnersIntro:
      "تتعاون أكسيفو مع S-uper لتقوية بنية الشبكات والمنطق الخلفي وأداء الأنظمة والبنية الرقمية لتطبيق S-uper.",
    partnersRelation: "S-uper × AXIVO",
    partnersBody:
      "نبني معًا خدمات أكثر مرونة، وسير عمل أذكى، وتكاملات قابلة للتوسع تساعد S-uper على تقديم تجارب أسرع وأكثر موثوقية للمستخدمين ومقدمي الخدمات.",
    partnersClosing: "نعمل معًا على التقنية لصناعة تجارب أفضل.",
    partnersEngineeringEyebrow: "نصمم الطبقة التالية",
    partnersEngineeringTitle: "ننشئ أساسًا رقميًا أقوى لـ S-uper.",
    partnersCapabilityNetwork: "بنية الشبكات",
    partnersCapabilityNetworkBody:
      "بوابات API مرنة وحدود خدمات موزعة وتكاملات تعتمد على الأحداث للحفاظ على اتصال S-uper عند التوسع.",
    partnersCapabilityLogic: "منطق الأعمال",
    partnersCapabilityLogicBody:
      "نماذج نطاق معيارية وسير عمل قابل للصيانة يبسط العمليات المعقدة بين مقدمي الخدمات والمستخدمين والخدمات الرقمية.",
    partnersCapabilityPerformance: "أداء المنصة",
    partnersCapabilityPerformanceBody:
      "تخزين مؤقت وإشراف وقابلية للتوسع مدروسة لتقليل زمن الاستجابة والحفاظ على أداء موثوق تحت الأحمال المختلفة.",
    partnersCapabilitySecurity: "الأمن والموثوقية",
    partnersCapabilitySecurityBody:
      "ضوابط انعدام الثقة واتصالات خدمات محمية واختبارات مؤتمتة ومسارات نشر مرنة لتشغيل آمن وثابت.",
  },
} as const;

type Language = keyof typeof copy;
type TranslationKey = keyof typeof copy.en;

type LanguageContextValue = {
  language: Language;
  t: (key: TranslationKey) => string;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      t: (key) => copy[language][key],
      toggleLanguage: () => setLanguage((current) => (current === "en" ? "ar" : "en")),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
