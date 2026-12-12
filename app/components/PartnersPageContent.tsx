"use client";

import Image from "next/image";
import { CloudCog, Gauge, Network, ShieldCheck, Workflow } from "lucide-react";
import axivoLogo from "../assets/images/axivo_logo.jpg";
import superLogo from "../assets/images/super.png";
import { useLanguage } from "../LanguageContext";

export default function PartnersPageContent() {
  const { t } = useLanguage();
  const capabilities = [
    { icon: Network, title: t("partnersCapabilityNetwork"), body: t("partnersCapabilityNetworkBody") },
    { icon: Workflow, title: t("partnersCapabilityLogic"), body: t("partnersCapabilityLogicBody") },
    { icon: Gauge, title: t("partnersCapabilityPerformance"), body: t("partnersCapabilityPerformanceBody") },
    { icon: ShieldCheck, title: t("partnersCapabilitySecurity"), body: t("partnersCapabilitySecurityBody") },
  ];

  return (
    <main className="partners-page" id="page-content">
      <section className="partners-hero" aria-labelledby="partners-title">
        <div className="partners-logos" aria-label="S-uper and AXIVO partnership">
          <div className="partner-logo-group">
            <div className="partner-logo-card partner-logo-card--super">
              <Image src={superLogo} alt="S-uper logo" priority />
            </div>
            <strong>S-uper</strong>
          </div>

          <div className="partners-x" aria-hidden="true">×</div>

          <div className="partner-logo-group">
            <div className="partner-logo-card">
              <Image src={axivoLogo} alt="AXIVO logo" priority />
            </div>
            <strong>AXIVO</strong>
          </div>
        </div>

        <div className="partners-copy">
          <p className="partners-eyebrow">{t("partnersEyebrow")}</p>
          <h1 id="partners-title">{t("partnersTitle")}</h1>
          <p className="partners-lead">{t("partnersIntro")}</p>
          <h2>{t("partnersRelation")}</h2>
          <p className="partners-body">{t("partnersBody")}</p>
          <div className="partners-divider" />
          <p className="partners-closing">{t("partnersClosing")}</p>
        </div>
      </section>

      <section className="partners-engineering" aria-labelledby="partners-engineering-title">
        <div className="partners-engineering__heading">
          <p className="partners-section-label"><CloudCog size={15} aria-hidden="true" />{t("partnersEngineeringEyebrow")}</p>
          <h2 id="partners-engineering-title">{t("partnersEngineeringTitle")}</h2>
        </div>
        <div className="partners-capabilities">
          {capabilities.map(({ icon: Icon, title, body }) => (
            <article className="partners-capability" key={title}>
              <span className="partners-capability__icon"><Icon size={19} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
