"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { worldLandPath } from "../assets/3d_designs/worldLandGeometry";
import { useLanguage } from "../LanguageContext";
import superDrivePreview from "../assets/images/superdrive.webp";
import auraPlusifyPreview from "../assets/images/auraplusify.webp";
import greenCarPreview from "../assets/images/greencar.webp";
import websiteIcon from "../assets/images/web.png";
import googlePlayIcon from "../assets/images/google-play.png";
import appStoreIcon from "../assets/images/app-store.png";

type PortfolioFilter = "all" | "mobile" | "websites" | "saas";
type VisualKind = "super-drive" | "aura-plusify" | "green-car" | "learning-management";

type PortfolioProject = {
  id: string;
  categories: readonly PortfolioFilter[];
  label: string;
  region?: string;
  name: string;
  subtitle: string;
  description: string;
  tags?: string[];
  subject: string;
  visual: VisualKind;
  overview: string;
  features?: string[];
  comingSoon?: boolean;
  website?: string;
  googlePlay?: string;
  appStore?: string;
};

type PortfolioCopy = {
  eyebrow: string;
  titleStart: string;
  titleEnd: string;
  intro: string;
  filters: { id: PortfolioFilter; label: string }[];
  workEyebrow: string;
  workTitle: string;
  projects: PortfolioProject[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
  contactSubject: string;
  filterLabel: string;
  projectsLabel: string;
};

const portfolioCopy: { en: PortfolioCopy; ar: PortfolioCopy } = {
  en: {
    eyebrow: "Selected Work",
    titleStart: "Projects Built.",
    titleEnd: "Ideas Delivered.",
    intro:
      "Explore selected mobile, website, and SaaS projects developed with a focus on clear experiences and practical engineering.",
    filters: [
      { id: "all", label: "All Work" },
      { id: "mobile", label: "Mobile Apps" },
      { id: "websites", label: "Websites" },
      { id: "saas", label: "SaaS" },
    ],
    workEyebrow: "Project Showcase",
    workTitle: "Selected Projects",
    projects: [
      {
        id: "super-drive",
        categories: ["mobile"] as const,
        label: "Ride-Hailing Mobile Application",
        region: "Production Mobile App",
        name: "Super Drive",
        subtitle: "Transportation and ride-hailing experience",
        description:
          "ride-hailing application built for driver and customer journeys, with live location, route calculations, Google Maps, and payment capabilities.",
        subject: "Super Drive project",
        visual: "super-drive" as const,
        overview: "Super Drive is a production ride-hailing and transportation application with distinct experiences for customers and drivers.",
        googlePlay: "https://play.google.com/store/apps/details?id=com.Superdrive.app",
        appStore: "https://apps.apple.com/eg/app/super-drive-egypt/id676392",
        website: "https://www.superdrivee.com/",
      },
      {
        id: "green-car",
        categories: ["websites", "mobile"] as const,
        label: "Automotive Project",
        region: "Website",
        name: "Green Car",
        subtitle: "Project showcase",
        description:
        "Green Car is Car Cleaning Company located in Saudi Arabia",
        subject: "Green Car ",
        visual: "green-car" as const,
        overview: "Green Car is Car Cleaning Company located in Saudi Arabia",
        website: "https://greencar.app/",
        googlePlay: "https://play.google.com/store/apps/details?id=com.wb.greencar",
        appStore: "https://apps.apple.com/us/app/green-car-app/id6740742902",
      },
      {
        id: "aura-plusify",
        categories: ["websites"] as const,
        label: "Website Project",
        region: "Website",
        name: "Aura Plusify",
        subtitle: "Project showcase",
        description:
        "A digital project for aura plusify students to check their certificates and their results.",
        subject: "Aura Plusify project",
        visual: "aura-plusify" as const,
        overview: "A digital project for aura plusify students to check their certificates and their results.",
        website: "https://www.auraplusify.com/",
      },
      
      {
        id: "learning-management",
        categories: ["saas"] as const,
        label: "Learning Management SaaS",
        region: "Coming Soon",
        name: "Learning Management System",
        subtitle: "SaaS platform in development",
        description:
          "A learning management system. Product details and launch information will be added when the platform is available.",
        subject: "Learning Management System",
        visual: "learning-management" as const,
        overview: "A learning management system is planned for future release as part of AXIVO's SaaS work.",
        comingSoon: true,
      },
    ],
    ctaEyebrow: "Built for Zero-Defect Enterprise Solutions",
    ctaTitle: "Have a Mission-Critical System to Build?",
    ctaDescription:
      "Partner with AXIVO's world-class engineering teams to turn ambitious technical roadmaps into production reality.",
    ctaPrimary: "Start a Project",
    ctaSecondary: "Explore Services",
    contactSubject: "AXIVO project consultation",
    filterLabel: "Filter our work",
    projectsLabel: "Our work case studies",
  },
  ar: {
    eyebrow: "أعمال مختارة",
    titleStart: "مشاريع بُنيت.",
    titleEnd: "وأفكار تحولت إلى واقع.",
    intro:
      "استكشف مجموعة مختارة من تطبيقات الهواتف والمواقع ومنصات SaaS بتجارب واضحة وهندسة عملية.",
    filters: [
      { id: "all", label: "كل الأعمال" },
      { id: "mobile", label: "تطبيقات الهواتف" },
      { id: "websites", label: "المواقع الإلكترونية" },
      { id: "saas", label: "SaaS" },
    ],
    workEyebrow: "عرض المشاريع",
    workTitle: "مشاريع مختارة",
    projects: [
      {
        id: "super-drive",
        categories: ["mobile"] as const,
        label: "تطبيق هاتف للحجوزات والتنقل",
        region: "تطبيق هاتف إنتاجي",
        name: "Super Drive",
        subtitle: "تجربة نقل وحجز رحلات",
        description:
          "تطبيق حقيقي للنقل وحجز الرحلات يجمع تجربة العميل والسائق مع تحديد الموقع المباشر والخرائط وحساب المسافات والمدفوعات.",
        subject: "مشروع Super Drive",
        visual: "super-drive" as const,
        overview: "Super Drive تطبيق إنتاجي لحجز الرحلات والتنقل، ويقدم تجارب منفصلة للعملاء والسائقين.",
        googlePlay: "https://play.google.com/store/apps/details?id=com.Superdrive.app",
        appStore: "https://apps.apple.com/eg/app/super-drive-egypt/id676392",
        website: "https://www.superdrivee.com/",
      },
      {
        id: "aura-plusify",
        categories: ["websites"] as const,
        label: "مشروع تطبيق",
        region: "موقع إلكتروني",
        name: "Aura Plusify",
        subtitle: "عرض المشروع",
        description:
          "عرض مشروع رقمي لـ Aura Plusify.",
        subject: "مشروع Aura Plusify",
        visual: "aura-plusify" as const,
        overview: "يظهر Aura Plusify من خلال عرضه المرئي وهوية المشروع.",
      },
      {
        id: "learning-management",
        categories: ["saas"] as const,
        label: "منصة SaaS للتعليم",
        region: "قريبًا",
        name: "نظام إدارة التعلم",
        subtitle: "منصة SaaS قيد التطوير",
        description:
          "نظام إدارة تعلم مخطط ضمن أعمال AXIVO في قطاع SaaS. ستتم إضافة تفاصيل المنصة وموعد الإطلاق عند توفرها.",
        subject: "نظام إدارة التعلم",
        visual: "learning-management" as const,
        overview: "منصة إدارة تعلم مخطط إصدارها ضمن أعمال AXIVO المستقبلية في مجال SaaS.",
        comingSoon: true,
      },
      {
        id: "green-car",
        categories: ["websites" , "mobile"] as const,
        label: "مشروع سيارات",
        region: "موقع إلكتروني",
        name: "Green Car",
        subtitle: "عرض المشروع",
        description:
          "عرض مشروع إلكتروني بصري لـ Green Car.",
        subject: "مشروع Green Car",
        visual: "green-car" as const,
        overview: "يظهر Green Car من خلال عرضه المرئي وهوية المشروع.",
      },
    ],
    ctaEyebrow: "حلول مؤسسية دقيقة وموثوقة",
    ctaTitle: "هل لديك نظام حيوي ترغب في بنائه؟",
    ctaDescription:
      "تعاون مع فرق أكسيفو الهندسية لتحويل خططك التقنية الطموحة إلى حلول جاهزة للإنتاج.",
    ctaPrimary: "ابدأ مشروعًا",
    ctaSecondary: "استكشف الخدمات",
    contactSubject: "استشارة حول أعمال ومشاريع أكسيفو",
    filterLabel: "تصفية مشاريع الأعمال",
    projectsLabel: "دراسات حالة للمشاريع",
  },
} as const;

const portfolioGlobeLocations = {
  newYork: { longitude: -74.006, latitude: 40.7128 },
  london: { longitude: -0.1276, latitude: 51.5072 },
  frankfurt: { longitude: 8.6821, latitude: 50.1109 },
  cairo: { longitude: 31.2357, latitude: 30.0444 },
  jeddah: { longitude: 39.1925, latitude: 21.4858 },
  riyadh: { longitude: 46.6753, latitude: 24.7136 },
  doha: { longitude: 51.531, latitude: 25.2854 },
  dubai: { longitude: 55.2708, latitude: 25.2048 },
  nairobi: { longitude: 36.8219, latitude: -1.2921 },
  mumbai: { longitude: 72.8777, latitude: 19.076 },
  singapore: { longitude: 103.8198, latitude: 1.3521 },
} as const;

type PortfolioGlobeCity = keyof typeof portfolioGlobeLocations;

const portfolioGlobeCityIds: PortfolioGlobeCity[] = [
  "newYork",
  "london",
  "frankfurt",
  "cairo",
  "jeddah",
  "riyadh",
  "doha",
  "dubai",
  "nairobi",
  "mumbai",
  "singapore",
];

const portfolioGlobeRouteDefinitions = [
  { from: "newYork", to: "london" },
  { from: "london", to: "frankfurt", secondary: true },
  { from: "frankfurt", to: "cairo" },
  { from: "cairo", to: "jeddah", secondary: true },
  { from: "jeddah", to: "riyadh" },
  { from: "riyadh", to: "doha", secondary: true },
  { from: "riyadh", to: "dubai" },
  { from: "jeddah", to: "nairobi", secondary: true },
  { from: "dubai", to: "mumbai" },
  { from: "mumbai", to: "singapore", secondary: true },
] as const satisfies readonly {
  from: PortfolioGlobeCity;
  to: PortfolioGlobeCity;
  secondary?: boolean;
}[];

function projectPortfolioGlobeLocation(city: PortfolioGlobeCity) {
  const { longitude, latitude } = portfolioGlobeLocations[city];
  return {
    x: ((longitude + 180) / 360) * 560,
    y: ((90 - latitude) / 180) * 280,
  };
}

function getPortfolioGlobeRoute(route: (typeof portfolioGlobeRouteDefinitions)[number]) {
  const start = projectPortfolioGlobeLocation(route.from);
  const end = projectPortfolioGlobeLocation(route.to);
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const control = {
    x: (start.x + end.x) / 2,
    y: (start.y + end.y) / 2 - Math.min(25, 4 + distance * 0.1),
  };

  return {
    start,
    end,
    control,
    path: `M${start.x} ${start.y} Q${control.x} ${control.y} ${end.x} ${end.y}`,
  };
}

function getPortfolioGlobeRoutePoint(
  route: ReturnType<typeof getPortfolioGlobeRoute>,
  progress: number,
) {
  const inverse = 1 - progress;
  return {
    x:
      inverse * inverse * route.start.x +
      2 * inverse * progress * route.control.x +
      progress * progress * route.end.x,
    y:
      inverse * inverse * route.start.y +
      2 * inverse * progress * route.control.y +
      progress * progress * route.end.y,
  };
}

function PortfolioGlobeRoutes({ offset = 0 }: { offset?: number }) {
  const transform = offset ? `translate(${offset} 0)` : undefined;
  const routeGeometries = portfolioGlobeRouteDefinitions.map((route) => ({
    ...route,
    geometry: getPortfolioGlobeRoute(route),
  }));
  const transferPackets = [
    { route: 0, progress: 0.38, alternate: false },
    { route: 3, progress: 0.62, alternate: true },
    { route: 6, progress: 0.42, alternate: false },
    { route: 9, progress: 0.56, alternate: true },
  ];
  const jeddah = projectPortfolioGlobeLocation("jeddah");
  const riyadh = projectPortfolioGlobeLocation("riyadh");

  return (
    <g className="portfolio-globe__routes" transform={transform}>
      {routeGeometries.map((route) => (
        <path
          key={`${route.from}-${route.to}`}
          className={`portfolio-map__route${"secondary" in route && route.secondary ? " portfolio-map__route--secondary" : ""}`}
          d={route.geometry.path}
        />
      ))}
      {portfolioGlobeCityIds.map((city) => {
        const { x, y } = projectPortfolioGlobeLocation(city);
        const isHub = city === "jeddah" || city === "riyadh";

        return (
          <circle
            key={city}
            className={`portfolio-globe__node${isHub ? " portfolio-globe__node--hub" : ""}`}
            cx={x}
            cy={y}
            r={isHub ? 4.2 : 3.2}
          />
        );
      })}
      {transferPackets.map(({ route, progress, alternate }, index) => {
        const point = getPortfolioGlobeRoutePoint(routeGeometries[route].geometry, progress);

        return (
          <circle
            key={index}
            className={`portfolio-globe__packet${alternate ? " portfolio-globe__packet--alt" : ""}`}
            cx={point.x}
            cy={point.y}
            r="2.4"
          />
        );
      })}
      <path
        className="portfolio-globe__label-leader"
        d={`M${jeddah.x} ${jeddah.y} l-7 7`}
      />
      <text className="portfolio-globe__city-label" x={jeddah.x - 34} y={jeddah.y + 13}>
        JEDDAH
      </text>
      <path
        className="portfolio-globe__label-leader"
        d={`M${riyadh.x} ${riyadh.y} l6 -6`}
      />
      <text className="portfolio-globe__city-label" x={riyadh.x + 7} y={riyadh.y - 7}>
        RIYADH
      </text>
    </g>
  );
}

function PortfolioGlobeLand({ offset = 0 }: { offset?: number }) {
  const transform = offset ? `translate(${offset} 0)` : undefined;

  return (
    <g className="portfolio-globe__continents" transform={transform}>
      <path d={worldLandPath} />
    </g>
  );
}

function PortfolioVisual({ kind }: { kind: VisualKind }) {
  if (kind === "learning-management") {
    return (
      <figure className="portfolio-visual learning-preview" data-chart-reveal>
        <div className="learning-preview__sidebar">
          <i /><i /><i /><i />
        </div>
        <div className="learning-preview__content">
          <div className="learning-preview__top">Learning Management System</div>
          <div className="learning-preview__cards">
            <i /><i /><i />
          </div>
          <div className="learning-preview__progress" />
        </div>
        <span className="learning-preview__soon">Coming Soon</span>
      </figure>
    );
  }

  if (kind === "super-drive") {
    return (
      <figure className="portfolio-visual portfolio-project-image" data-chart-reveal>
        <Image
          src={superDrivePreview}
          alt="Super Drive ride-hailing application preview"
          fill
          sizes="(max-width: 740px) 92vw, (max-width: 1200px) 48vw, 640px"
        />
      </figure>
    );
  }

  if (kind === "aura-plusify") {
    return (
      <figure className="portfolio-visual portfolio-project-image" data-chart-reveal>
        <Image
          src={auraPlusifyPreview}
          alt="Aura Plusify application preview"
          fill
          sizes="(max-width: 740px) 92vw, (max-width: 1200px) 48vw, 640px"
        />
      </figure>
    );
  }

  if (kind === "green-car") {
    return (
      <figure className="portfolio-visual portfolio-project-image" data-chart-reveal>
        <Image
          src={greenCarPreview}
          alt="Green Car project preview"
          fill
          sizes="(max-width: 740px) 92vw, (max-width: 1200px) 48vw, 640px"
        />
      </figure>
    );
  }

  if (kind === "payments") {
    return (
      <div className="portfolio-visual portfolio-visual--payments" aria-hidden="true" data-chart-reveal>
        <div className="portfolio-ui__topbar"><span><i /><i /><i /></span><b>NILEPAY // CLEARING CORE</b><strong>LIVE</strong></div>
        <div className="portfolio-payments__chart">
          <div><span>SETTLEMENT THROUGHPUT</span><strong>14,290 <small>/s</small></strong></div>
          <svg viewBox="0 0 480 130" preserveAspectRatio="none">
            <path d="M0 104 C44 92 62 108 100 90 S153 37 198 61 S260 119 310 64 S378 32 414 47 S454 26 480 20" fill="none" stroke="#44b7ff" strokeWidth="3" pathLength={1} />
            <path d="M0 104 C44 92 62 108 100 90 S153 37 198 61 S260 119 310 64 S378 32 414 47 S454 26 480 20 V130 H0Z" fill="url(#portfolioPayFill)" />
            <defs><linearGradient id="portfolioPayFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#239bff" stopOpacity=".28" /><stop offset="1" stopColor="#239bff" stopOpacity="0" /></linearGradient></defs>
          </svg>
          <div><span>GLOBAL ROUTING: ACTIVE</span><span>99.99% SLA</span></div>
        </div>
        <div className="portfolio-payments__tiles">
          <div><small>SETTLED TODAY</small><strong>$84.7M</strong><i>+12.4%</i></div>
          <div><small>AVG. LATENCY</small><strong>0.008 ms</strong><i>OPTIMAL</i></div>
          <div><small>NETWORK NODES</small><strong>24 ACTIVE</strong><i>SYNCED</i></div>
        </div>
        <div className="portfolio-payments__ledger">
          <span>TX-90412</span><span>EG → GCC · AED</span><b>SETTLED</b>
          <span>TX-90413</span><span>EU → EG · EUR</span><b>SETTLED</b>
          <span>TX-90414</span><span>EG → GCC · USD</span><b>SETTLED</b>
        </div>
      </div>
    );
  }

  if (kind === "logistics") {
    return (
      <div className="portfolio-visual portfolio-visual--logistics" aria-hidden="true" data-chart-reveal>
        <div className="portfolio-ui__topbar"><span><i /><i /><i /></span><b>OMNILOGIX // FLEET MESH</b><strong>12,408 ONLINE</strong></div>
        <div className="portfolio-map">
          <div className="portfolio-map__grid" />
          <svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid meet">
            <defs>
              <radialGradient id="portfolioGlobeOcean" cx="34%" cy="28%" r="76%">
                <stop offset="0" stopColor="#205d80" />
                <stop offset="0.58" stopColor="#10395d" />
                <stop offset="1" stopColor="#07172e" />
              </radialGradient>
              <linearGradient id="portfolioGlobeLand" x1="0" x2="0.8" y1="0" y2="1">
                <stop offset="0" stopColor="#83caff" />
                <stop offset="0.48" stopColor="#4a98e6" />
                <stop offset="1" stopColor="#2565b7" />
              </linearGradient>
              <clipPath id="portfolioGlobeClip">
                <circle cx="280" cy="130" r="122" />
              </clipPath>
            </defs>
            <circle className="portfolio-globe__halo" cx="280" cy="130" r="136" />
            <circle className="portfolio-globe__sphere" cx="280" cy="130" r="122" />
            <g clipPath="url(#portfolioGlobeClip)">
              <g className="portfolio-globe__spin">
                <rect x="0" y="0" width="1120" height="280" fill="transparent" />
                <PortfolioGlobeLand />
                <PortfolioGlobeLand offset={560} />
                <PortfolioGlobeRoutes />
                <PortfolioGlobeRoutes offset={560} />
              </g>
              <g className="portfolio-globe__graticule">
                <ellipse cx="280" cy="130" rx="40" ry="120" />
                <ellipse cx="280" cy="130" rx="80" ry="120" />
                <ellipse cx="280" cy="130" rx="117" ry="120" />
                <ellipse cx="280" cy="88" rx="100" ry="31" />
                <ellipse cx="280" cy="130" rx="121" ry="42" />
                <ellipse cx="280" cy="172" rx="100" ry="31" />
              </g>
            </g>
            <circle className="portfolio-globe__rim" cx="280" cy="130" r="122" />
          </svg>
          <span className="portfolio-map__badge">GLOBAL DATA ROUTING · LIVE</span>
        </div>
        <div className="portfolio-logistics__metrics">
          <div><small>FLEET EFFICIENCY</small><strong>+34.2%</strong><i /></div>
          <div><small>ON-TIME ARRIVAL</small><strong>99.98%</strong><i /></div>
        </div>
        <div className="portfolio-logistics__footer"><span><i /> AI DISPATCH ACTIVE</span><span>1,842 ROUTES OPTIMIZED</span></div>
      </div>
    );
  }

  if (kind === "healthcare") {
    return (
      <div className="portfolio-visual portfolio-visual--healthcare" aria-hidden="true" data-chart-reveal>
        <div className="portfolio-ui__topbar"><span><i /><i /><i /></span><b>AEGISHEALTH // CLINICAL NETWORK</b><strong>SECURE</strong></div>
        <div className="portfolio-health__chart">
          <div><span>CLINICAL TELEMETRY INGESTION</span><strong>2,481 <small>DEVICE SIGNALS</small></strong></div>
          <svg viewBox="0 0 480 130" preserveAspectRatio="none">
            <path d="M0 103 C36 94 63 107 99 84 S151 95 188 62 S245 81 278 56 S332 68 367 38 S432 48 480 20" fill="none" stroke="#44b7ff" strokeWidth="3" pathLength={1} />
            <path d="M0 103 C36 94 63 107 99 84 S151 95 188 62 S245 81 278 56 S332 68 367 38 S432 48 480 20 V130 H0Z" fill="url(#portfolioHealthFill)" />
            <defs><linearGradient id="portfolioHealthFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#239bff" stopOpacity=".28" /><stop offset="1" stopColor="#239bff" stopOpacity="0" /></linearGradient></defs>
          </svg>
          <div><span>CLINICAL DATA SYNC: ACTIVE</span><span>148 FACILITIES</span></div>
        </div>
        <div className="portfolio-health__tiles">
          <div><small>RECORDS SECURED</small><strong>2.8M+</strong><i>SYNCED</i></div>
          <div><small>SERVICE UPTIME</small><strong>99.99%</strong><i>RESILIENT</i></div>
          <div><small>TRUST GATEWAY</small><strong>ZERO-TRUST</strong><i>VERIFIED</i></div>
        </div>
        <div className="portfolio-health__ledger">
          <span>FHIR-48210</span><span>CLINICAL RECORD · SYNC</span><b>SECURE</b>
          <span>HL7-48211</span><span>DIAGNOSTIC IMAGE · ARCHIVED</span><b>VERIFIED</b>
          <span>IOMT-48212</span><span>TELEMETRY · ENCRYPTED</span><b>LIVE</b>
        </div>
        <div className="portfolio-health__footer"><span><i /> SOVEREIGN REGION // ACTIVE</span><span>FHIR · HL7 · ENCRYPTED</span></div>
      </div>
    );
  }

  return (
    <div className="portfolio-visual portfolio-visual--trading" aria-hidden="true" data-chart-reveal>
      <div className="portfolio-ui__topbar"><span><i /><i /><i /></span><b>FINPULSE // INSTITUTIONAL TERMINAL</b><strong>MARKET OPEN</strong></div>
      <div className="portfolio-trading__ticker"><div><small>PORTFOLIO VALUE</small><strong>$420.8M</strong><i>+2.84%</i></div><div><small>RISK SCORE</small><strong>2.84</strong></div><div><small>ALLOCATION</small><strong>DIRECT DMA</strong></div></div>
      <div className="portfolio-trading__chart">
        <div><span>NASDAQ COMPOSITE</span><strong>18,642.73 <i>+2.16%</i></strong></div>
        <svg viewBox="0 0 500 180" preserveAspectRatio="none">
          <path d="M0 148 C36 126 55 133 88 110 S133 121 162 95 S211 117 244 81 S295 92 322 64 S372 84 402 45 S462 59 500 24 V180 H0Z" fill="url(#portfolioTradeFill)" />
          <path d="M0 148 C36 126 55 133 88 110 S133 121 162 95 S211 117 244 81 S295 92 322 64 S372 84 402 45 S462 59 500 24" fill="none" stroke="#45b9ff" strokeWidth="3" pathLength={1} />
          <defs><linearGradient id="portfolioTradeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#168dff" stopOpacity=".3" /><stop offset="1" stopColor="#168dff" stopOpacity="0" /></linearGradient></defs>
        </svg>
        <div className="portfolio-trading__axis"><span>09:30</span><span>11:00</span><span>13:30</span><span>16:00</span></div>
      </div>
      <div className="portfolio-trading__positions"><span>SYMBOL</span><span>POSITION</span><span>CHANGE</span><b>NVDA</b><strong>+1,240</strong><i>+4.82%</i><b>MSFT</b><strong>+860</strong><i>+2.17%</i><b>NVDA</b><strong>+1,240</strong><i>+4.82%</i></div>
    </div>
  );
}

export default function PortfolioPageContent() {
  const { language } = useLanguage();
  const content = portfolioCopy[language];
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("all");
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioCopy.en.projects)[number] | (typeof portfolioCopy.ar.projects)[number] | null>(null);
  const pageRef = useRef<HTMLElement | null>(null);
  const visibleProjects = content.projects.filter(
    (project) => activeFilter === "all" || project.categories.some((category) => category === activeFilter),
  );
  const contactHref = `mailto:abdullahghiath2003@gmail.com?subject=${encodeURIComponent(content.contactSubject)}`;

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      page.querySelectorAll<HTMLElement>("[data-scroll-reveal], [data-chart-reveal]").forEach((target) => {
        target.classList.add("portfolio-reveal-visible");
        target.classList.add("portfolio-chart-visible");
      });
      return;
    }

    const targets = page.querySelectorAll<HTMLElement>("[data-scroll-reveal], [data-chart-reveal]");
    if (!targets.length) return;

    page.classList.add("portfolio-motion-ready");
    const reveal = (target: HTMLElement) => {
      if (target.hasAttribute("data-scroll-reveal")) {
        target.classList.add("portfolio-reveal-visible");
      }
      if (target.hasAttribute("data-chart-reveal")) {
        target.classList.add("portfolio-chart-visible");
      }
    };
    if (!("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return () => {
        page.classList.remove("portfolio-motion-ready");
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!(entry.target instanceof HTMLElement)) return;
          if (entry.isIntersecting) {
            reveal(entry.target);
            if (entry.target.hasAttribute("data-scroll-reveal")) {
              observer.unobserve(entry.target);
            }
          } else if (entry.target.hasAttribute("data-chart-reveal")) {
            entry.target.classList.remove("portfolio-chart-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      page.classList.remove("portfolio-motion-ready");
    };
  }, [activeFilter, language]);

  useEffect(() => {
    if (!selectedProject) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <main className="portfolio-page" id="page-content" ref={pageRef}>
      <section className="portfolio-hero" aria-labelledby="portfolio-title" data-scroll-reveal>
        <p className="portfolio-hero__eyebrow"><span />{content.eyebrow}</p>
        <h1 className="portfolio-hero__title" id="portfolio-title">
          {content.titleStart}
          <span>{content.titleEnd}</span>
        </h1>
        <p className="portfolio-hero__intro">{content.intro}</p>
        <div className="portfolio-filters" role="group" aria-label={content.filterLabel}>
          {content.filters.map((filter) => (
            <button
              className={activeFilter === filter.id ? "portfolio-filter portfolio-filter--active" : "portfolio-filter"}
              type="button"
              aria-pressed={activeFilter === filter.id}
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      <section className="portfolio-work portfolio-shell" aria-label={content.projectsLabel} data-scroll-reveal>
        <div className="portfolio-work__heading" data-scroll-reveal>
          <div><p className="portfolio-section-eyebrow">{content.workEyebrow}</p><h2>{content.workTitle}</h2></div>
          <span><i />{String(visibleProjects.length).padStart(2, "0")} SELECTED SYSTEMS</span>
        </div>
        <div className="portfolio-projects">
          {visibleProjects.map((project, index) => (
            <article
              className={`portfolio-project${index % 2 === 1 ? " portfolio-project--reverse" : ""}`}
              key={`${activeFilter}-${project.id}`}
              data-scroll-reveal
            >
              <div className="portfolio-project__copy">
                <div className="portfolio-project__meta">
                  <span>{project.label}</span>
                  <small><i />{project.region}</small>
                </div>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p className="portfolio-project__description">{project.description}</p>
                {project.id === "learning-management" ? (
                  <span className="portfolio-project__coming-soon">
                    <i />{language === "ar" ? "قريبًا" : "Coming Soon"}
                  </span>
                ) : project.website || project.googlePlay || project.appStore ? (
                  <div className="portfolio-project__actions">
                    {project.website && (
                      <a href={project.website} target="_blank" rel="noreferrer" aria-label={language === "ar" ? "فتح الموقع الإلكتروني" : "Visit website"}>
                        <Image src={websiteIcon} alt="" width={24} height={24} />
                        <span>{language === "ar" ? "الموقع الإلكتروني" : "Website"}</span>
                      </a>
                    )}
                    {project.googlePlay && (
                      <a href={project.googlePlay} target="_blank" rel="noreferrer" aria-label="Open on Google Play">
                        <Image src={googlePlayIcon} alt="" width={24} height={24} />
                        <span>Google Play</span>
                      </a>
                    )}
                    {project.appStore && (
                      <a href={project.appStore} target="_blank" rel="noreferrer" aria-label="Open on the App Store">
                        <Image src={appStoreIcon} alt="" width={24} height={24} />
                        <span>App Store</span>
                      </a>
                    )}
                  </div>
                ) : null}
              </div>
              <div className="portfolio-project__visual">
                <PortfolioVisual kind={project.visual} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedProject && typeof document !== "undefined" && createPortal(
        <div
          className="portfolio-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <section
            className="portfolio-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="portfolio-modal__close"
              type="button"
              aria-label={language === "ar" ? "إغلاق" : "Close project"}
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <div className="portfolio-modal__preview">
              <PortfolioVisual kind={selectedProject.visual} />
            </div>
            <div className="portfolio-modal__content">
              <p className="portfolio-section-eyebrow">{selectedProject.label}</p>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <p className="portfolio-modal__subtitle">{selectedProject.subtitle}</p>
              <p className="portfolio-modal__overview">{selectedProject.overview}</p>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div className="portfolio-modal__features">
                  <h3>{language === "ar" ? "المميزات" : "Key Features"}</h3>
                  <ul>
                    {selectedProject.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {("website" in selectedProject || "googlePlay" in selectedProject) && (
                <div className="portfolio-modal__links">
                  {"website" in selectedProject && typeof selectedProject.website === "string" && (
                    <a href={selectedProject.website} target="_blank" rel="noreferrer" aria-label={language === "ar" ? "فتح الموقع الإلكتروني" : "Visit website"}>
                      <Image src={websiteIcon} alt="" width={28} height={28} />
                      <span>{language === "ar" ? "الموقع الإلكتروني" : "Website"}</span>
                    </a>
                  )}
                  {"googlePlay" in selectedProject && typeof selectedProject.googlePlay === "string" && (
                    <a href={selectedProject.googlePlay} target="_blank" rel="noreferrer" aria-label="Open on Google Play">
                      <Image src={googlePlayIcon} alt="" width={28} height={28} />
                      <span>Google Play</span>
                    </a>
                  )}
                  {"appStore" in selectedProject && typeof selectedProject.appStore === "string" && (
                    <a href={selectedProject.appStore} target="_blank" rel="noreferrer" aria-label="Open on the App Store">
                      <Image src={appStoreIcon} alt="" width={28} height={28} />
                      <span>App Store</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>,
        document.body,
      )}

      <section className="portfolio-cta portfolio-shell" aria-labelledby="portfolio-cta-title" data-scroll-reveal>
        <div className="portfolio-cta__copy" data-scroll-reveal>
          <p className="portfolio-cta__eyebrow"><span />{content.ctaEyebrow}</p>
          <h2 id="portfolio-cta-title">{content.ctaTitle}</h2>
          <p>{content.ctaDescription}</p>
        </div>
        <div className="portfolio-cta__actions">
          <a className="portfolio-cta__primary" href={contactHref}>{content.ctaPrimary}<ArrowRight size={14} aria-hidden="true" /></a>
          <Link className="portfolio-cta__secondary" href="/services">{content.ctaSecondary}</Link>
        </div>
      </section>
    </main>
  );
}
