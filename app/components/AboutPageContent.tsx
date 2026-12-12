"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Handshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";
import IntelligentSystemsHero from "./IntelligentSystemsHero";

export default function AboutPageContent() {
  const { t } = useLanguage();

  const values = [
    { icon: Lightbulb, label: "capability", title: "innovation", description: "innovationBody" },
    { icon: BadgeCheck, label: "standard", title: "quality", description: "qualityBody" },
    { icon: Handshake, label: "culture", title: "partnership", description: "partnershipBody" },
    { icon: ShieldCheck, label: "integrity", title: "reliability", description: "reliabilityBody" },
  ] as const;

  return (
    <main className="about-page" id="page-content">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__inner">
          <div className="about-hero__copy">
            <p className="about-eyebrow"><span />{t("aboutEyebrow")}</p>
            <h1 className="about-hero__title" id="about-title">
              {t("aboutHeadlineStart")}
              <span>{t("aboutHeadlineEnd")}</span>
            </h1>
            <p className="about-hero__intro">{t("aboutIntro")}</p>
            <p className="about-hero__detail">{t("aboutDetail")}</p>
            <div className="about-hero__actions">
              <Link className="about-button about-button--primary" href="/services">
                {t("discoverSolutions")} <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link className="about-button about-button--secondary" href="#about-stats">
                <ShieldCheck size={13} aria-hidden="true" />{t("viewEnterpriseSla")}
              </Link>
            </div>
            <div className="about-stats" id="about-stats">
              <div><strong>99.98%</strong><span>{t("uptimeSla")}</span></div>
              <div><strong>{t("tierOne")}</strong><span>{t("zeroTrustSecurity")}</span></div>
              <div><strong>14+</strong><span>{t("globalMarkets")}</span></div>
            </div>
          </div>

          <div className="about-hero__art">
            <IntelligentSystemsHero />
          </div>
        </div>
      </section>

      <section className="about-purpose" aria-labelledby="purpose-title" id="purpose">
        <div className="about-section-heading">
          <div>
            <span className="about-section-heading__eyebrow">{t("strategicPillars")}</span>
            <h2 id="purpose-title">{t("purposeHorizon")}</h2>
          </div>
          <span className="about-section-heading__meta">{t("locationDelivery")}</span>
        </div>
        <div className="purpose-grid">
          <article className="purpose-card">
            <div className="purpose-card__top">
              <span className="purpose-card__icon"><Rocket size={18} aria-hidden="true" /></span>
              <span className="purpose-card__number">01 // PILLAR</span>
            </div>
            <h3>{t("mission")}</h3>
            <p>{t("missionBody")}</p>
            <div className="purpose-card__tags">
              <span>{t("scalabilityFirst")}</span><span>{t("operationalSimplicity")}</span>
            </div>
          </article>
          <article className="purpose-card">
            <div className="purpose-card__top">
              <span className="purpose-card__icon"><Compass size={18} aria-hidden="true" /></span>
              <span className="purpose-card__number">02 // PILLAR</span>
            </div>
            <h3>{t("vision")}</h3>
            <p>{t("visionBody")}</p>
            <div className="purpose-card__tags">
              <span>{t("globalRecognition")}</span><span>{t("longTermEquity")}</span>
            </div>
          </article>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-title">
        <div className="about-section-heading about-section-heading--values">
          <div>
            <span className="about-section-heading__eyebrow">{t("coreValues")}</span>
            <h2 id="values-title">{t("engineeringRigor")}</h2>
          </div>
        </div>
        <div className="values-grid">
          {values.map(({ icon: Icon, label, title, description }) => (
            <article className="value-card" key={title}>
              <span className="value-card__icon"><Icon size={16} aria-hidden="true" /></span>
              <span className="value-card__label">{t(label)}</span>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
