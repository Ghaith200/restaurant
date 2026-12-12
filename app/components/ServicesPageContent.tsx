"use client";

import Link from "next/link";
import {
  ArrowRight,
  Fingerprint,
  Megaphone,
  MessagesSquare,
  Monitor,
  PanelsTopLeft,
  PencilRuler,
  Smartphone,
  Workflow,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

const serviceIcons = [
  Smartphone,
  PanelsTopLeft,
  PencilRuler,
  Fingerprint,
  Megaphone,
  MessagesSquare,
  Monitor,
  Workflow,
] as const;

const serviceCopy = {
  en: {
    eyebrow: "Our services",
    titleStart: "One idea.",
    titleEnd: "Every step to make it real.",
    intro:
      "From shaping the first idea to building the product and growing its presence, bring the digital work your business needs together with AXIVO.",
    primaryCta: "Let’s talk",
    secondaryCta: "Explore services",
    flowLabel: "From idea to delivery",
    flowText: "Clear direction. Thoughtful delivery. Room to grow.",
    flowSteps: ["Understand", "Design", "Build", "Grow"],
    sectionEyebrow: "Service areas",
    sectionTitle: "Digital services built around your business.",
    sectionIntro:
      "Choose one discipline or combine several around the outcome you need. We shape the work to fit your goals, audience, and existing systems.",
    services: [
      {
        title: "Mobile app development",
        description:
          "Mobile experiences for iOS and Android, from clear product flows to reliable features built around the way people use your service.",
      },
      {
        title: "Web development",
        description:
          "Business websites and custom web applications designed to make information, services, and everyday tasks easier to reach.",
      },
      {
        title: "UI/UX design",
        description:
          "Research-informed user journeys and thoughtful interfaces that make digital products easier to understand and use.",
      },
      {
        title: "Brand identity",
        description:
          "A coherent visual identity—from logo and color to practical guidelines—that helps your business present itself consistently.",
      },
      {
        title: "Digital marketing",
        description:
          "Channel planning and digital campaigns shaped around your audience, business priorities, and the message you want to share.",
      },
      {
        title: "Social media",
        description:
          "Platform-aware content and a consistent social presence that gives your brand a useful way to connect with its community.",
      },
      {
        title: "Desktop applications",
        description:
          "Desktop software for focused workflows, internal tools, and business needs that call for a dedicated computer experience.",
      },
      {
        title: "Automation & integrations",
        description:
          "Connect the tools you already use and automate repetitive steps to make everyday work clearer and more efficient.",
      },
    ],
    approachEyebrow: "How we work",
    approachTitle: "A clear path from conversation to delivery.",
    approachIntro:
      "Good work starts with understanding the problem. Each step stays connected to the goal, with room for feedback as the solution takes shape.",
    approach: [
      {
        title: "Understand",
        description: "Align on your audience, needs, and what a useful outcome looks like.",
      },
      {
        title: "Shape",
        description: "Set a direction for the experience, scope, and practical next steps.",
      },
      {
        title: "Create",
        description: "Design and build the right combination of digital services.",
      },
      {
        title: "Improve",
        description: "Use feedback and real needs to guide what comes next.",
      },
    ],
    closingEyebrow: "Let’s make your next move count",
    closingTitle: "Tell us what your business needs.",
    closingText:
      "Share the idea, challenge, or opportunity you have in mind. We’ll start with a conversation about the right next step.",
    closingCta: "Start a conversation",
  },
  ar: {
    eyebrow: "خدماتنا الرقمية",
    titleStart: "فكرة واحدة.",
    titleEnd: "وكل خطوة لتحويلها إلى واقع.",
    intro:
      "من بلورة الفكرة الأولى إلى بناء المنتج وتعزيز حضوره، اجمع مع أكسيفو الأعمال الرقمية التي يحتاجها مشروعك.",
    primaryCta: "لنتحدث",
    secondaryCta: "استكشف الخدمات",
    flowLabel: "من الفكرة إلى التنفيذ",
    flowText: "اتجاه واضح. تنفيذ مدروس. ومساحة للنمو.",
    flowSteps: ["نفهم", "نصمم", "نبني", "نطوّر"],
    sectionEyebrow: "مجالات خدماتنا",
    sectionTitle: "خدمات رقمية تدعم تقدم أعمالك.",
    sectionIntro:
      "اختر مجالًا واحدًا أو اجمع عدة مجالات لتحقيق النتيجة التي تحتاجها. نصمم العمل ليتناسب مع أهدافك وجمهورك وأنظمتك الحالية.",
    services: [
      {
        title: "تطوير تطبيقات الهواتف",
        description:
          "تجارب للهواتف على iOS وAndroid، من مسارات استخدام واضحة إلى ميزات عملية تناسب طريقة استخدام الناس لخدمتك.",
      },
      {
        title: "تطوير الويب",
        description:
          "مواقع للأعمال وتطبيقات ويب مخصصة تجعل المعلومات والخدمات والمهام اليومية أسهل وصولًا.",
      },
      {
        title: "تصميم UI/UX",
        description:
          "رحلات استخدام مدروسة وواجهات واضحة تساعد الناس على فهم المنتجات الرقمية واستخدامها بسهولة.",
      },
      {
        title: "الهوية التجارية",
        description:
          "هوية بصرية متناسقة تشمل الشعار والألوان وإرشادات عملية تساعد أعمالك على الظهور بصورة موحدة.",
      },
      {
        title: "التسويق الرقمي",
        description:
          "تخطيط للقنوات وحملات رقمية تناسب جمهورك وأولويات عملك والرسالة التي تريد إيصالها.",
      },
      {
        title: "وسائل التواصل الاجتماعي",
        description:
          "محتوى يناسب المنصات وحضور اجتماعي متناسق يمنح علامتك طريقة فعالة للتواصل مع مجتمعها.",
      },
      {
        title: "تطبيقات سطح المكتب",
        description:
          "برمجيات لسطح المكتب تدعم سير العمل المتخصص والأدوات الداخلية واحتياجات الأعمال التي تتطلب تجربة حاسوبية مخصصة.",
      },
      {
        title: "الأتمتة والتكامل",
        description:
          "ربط الأدوات التي تستخدمها وأتمتة الخطوات المتكررة لتسهيل العمل اليومي وتحسين كفاءته.",
      },
    ],
    approachEyebrow: "طريقة عملنا",
    approachTitle: "مسار واضح من الحوار إلى التنفيذ.",
    approachIntro:
      "يبدأ العمل الجيد بفهم المشكلة. ونربط كل خطوة بالهدف، مع إتاحة المجال للملاحظات أثناء تطور الحل.",
    approach: [
      {
        title: "نفهم",
        description: "نتفق على الجمهور والاحتياجات والنتيجة العملية المطلوبة.",
      },
      {
        title: "نحدد الاتجاه",
        description: "نرسم ملامح التجربة والنطاق والخطوات العملية التالية.",
      },
      {
        title: "ننفذ",
        description: "نصمم ونبني المزيج المناسب من الخدمات الرقمية.",
      },
      {
        title: "نطوّر",
        description: "نستفيد من الملاحظات والاحتياجات الواقعية لتحديد ما يأتي لاحقًا.",
      },
    ],
    closingEyebrow: "لنخطُ خطوتك التالية معًا",
    closingTitle: "أخبرنا بما يحتاجه عملك.",
    closingText:
      "شاركنا فكرتك أو التحدي أو الفرصة التي تفكر فيها. نبدأ بحوار حول الخطوة التالية المناسبة.",
    closingCta: "ابدأ الحوار",
  },
} as const;

export default function ServicesPageContent() {
  const { language } = useLanguage();
  const content = serviceCopy[language];

  return (
    <main className="capabilities-page" id="page-content">
      <section className="capabilities-hero" aria-labelledby="services-title">
        <div className="capabilities-hero__copy">
          <p className="capabilities-eyebrow"><span />{content.eyebrow}</p>
          <h1 id="services-title">
            {content.titleStart}
            <span>{content.titleEnd}</span>
          </h1>
          <p className="capabilities-hero__intro">{content.intro}</p>
          <div className="capabilities-hero__actions">
            <Link className="capabilities-button capabilities-button--primary" href="/contact">
              {content.primaryCta}<ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a className="capabilities-button capabilities-button--secondary" href="#services-list">
              {content.secondaryCta}
            </a>
          </div>
        </div>

        <aside className="capabilities-journey" aria-label={content.flowLabel}>
          <div className="capabilities-journey__header">
            <span className="capabilities-journey__mark">A</span>
            <span>{content.flowLabel}</span>
            <i aria-hidden="true" />
          </div>
          <div className="capabilities-journey__path">
            {content.flowSteps.map((step, index) => (
              <div className="capabilities-journey__step" key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
                {index < content.flowSteps.length - 1 && <i aria-hidden="true" />}
              </div>
            ))}
          </div>
          <p>{content.flowText}</p>
        </aside>
      </section>

      <section className="capabilities-services" id="services-list" aria-labelledby="services-list-title">
        <div className="capabilities-section-heading">
          <div>
            <p className="capabilities-eyebrow">{content.sectionEyebrow}</p>
            <h2 id="services-list-title">{content.sectionTitle}</h2>
          </div>
          <p>{content.sectionIntro}</p>
        </div>

        <div className="capabilities-grid">
          {content.services.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <article className="capability-card" key={service.title}>
                <div className="capability-card__top">
                  <span className="capability-card__icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="capability-card__number">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="capability-card__rule" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="capabilities-approach" aria-labelledby="services-approach-title">
        <div className="capabilities-approach__heading">
          <p className="capabilities-eyebrow">{content.approachEyebrow}</p>
          <h2 id="services-approach-title">{content.approachTitle}</h2>
          <p>{content.approachIntro}</p>
        </div>
        <ol className="capabilities-steps">
          {content.approach.map((step, index) => (
            <li className="capabilities-step" key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="capabilities-cta" aria-labelledby="services-cta-title">
        <div>
          <p className="capabilities-eyebrow">{content.closingEyebrow}</p>
          <h2 id="services-cta-title">{content.closingTitle}</h2>
          <p>{content.closingText}</p>
        </div>
        <Link className="capabilities-button capabilities-button--primary" href="/contact">
          {content.closingCta}<ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
