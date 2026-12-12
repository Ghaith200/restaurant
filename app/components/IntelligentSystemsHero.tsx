"use client";

import { useState } from "react";
import { Activity, ShieldCheck, Waves } from "lucide-react";
import dynamic from "next/dynamic";
import { useLanguage } from "../LanguageContext";

const IntelligentSystemsScene = dynamic(
  () => import("../assets/3d_designs/IntelligentSystemsScene"),
  { ssr: false, loading: () => null },
);

export default function IntelligentSystemsHero() {
  const { t } = useLanguage();
  const [renderScene] = useState(() => {
    if (typeof window === "undefined") return false;
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const saveData = (navigator as Navigator & {
      connection?: { saveData?: boolean };
    }).connection?.saveData;
    const desktop = window.innerWidth >= 768 && !window.matchMedia("(pointer: coarse)").matches;
    return desktop &&
      !saveData &&
      hardwareConcurrency > 4 &&
      (typeof deviceMemory !== "number" || deviceMemory > 4);
  });

  return (
    <div className="systems-visual" role="group" aria-label={t("aboutVisualizationLabel")}>
      <div className="systems-visual__grid" aria-hidden="true" />
      <div className="systems-visual__header">
        <span><i />{t("aboutCoreEngine")}</span>
        <small>{t("liveRuntime")}</small>
      </div>
      {renderScene && <IntelligentSystemsScene />}
      <div className="systems-visual__core-label" aria-hidden="true">
        <span>{t("intelligentSystem")}</span>
        <strong>{t("subsystem")}</strong>
      </div>
      <div className="systems-visual__telemetry">
        <span>{t("aboutThroughput")}<strong>4.2 GB/s</strong></span>
        <span>{t("latency")}<strong>&lt; 1.4 ms</strong></span>
      </div>
      <div className="systems-badge systems-badge--audit">
        <ShieldCheck size={15} aria-hidden="true" />
        <span>{t("zeroTrustAudited")}</span>
      </div>
      <div className="systems-badge systems-badge--neural">
        <span className="systems-badge__icon"><Activity size={14} aria-hidden="true" /></span>
        <span><small>{t("activeNeuralEngine")}</small><strong>{t("predictiveWorkflows")}</strong></span>
      </div>
      <div className="systems-badge systems-badge--signal" aria-hidden="true">
        <Waves size={13} />
      </div>
    </div>
  );
}
