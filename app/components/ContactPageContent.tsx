"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { track } from "@vercel/analytics";
import { useLanguage } from "../LanguageContext";

const contactCopy = {
  en: {
    eyebrow: "LET'S BUILD TOGETHER",
    titleStart: "Architecting the Future.",
    titleEnd: "Let's Start the Conversation.",
    intro:
      "Tell us what you want to build, improve, or automate. Share the essentials and send a direct message to our team.",
    formTitle: "Send Us a Message",
    responseTime: "We aim to respond within 24 hours.",
    engagementDesk: "DIRECT MESSAGE",
    fullName: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    subject: "Subject",
    objectives: "Your Message",
    objectivesPlaceholder:
      "Tell us about your project, idea, question, or how we can help...",
    submit: "Send Message",
    sending: "Sending...",
    success: "Your submission was sent to the form service.",
    error: "Could not send your message. Please try again or use email.",
    emailNotice: "Your email app will open with your message addressed to our team.",
    directEmailEyebrow: "Prefer email?",
    directEmailTitle: "Send us a direct message",
    directEmailNote: "Your project details stay private.",
    directEmailLabel: "Direct email",
    required: "Required",
  },
  ar: {
    eyebrow: "لنبنِ معًا",
    titleStart: "نصمم مستقبل التقنية.",
    titleEnd: "لنبدأ الحوار.",
    intro:
      "اخبرنا عما تريد بناءه أو تحسينه أو أتمتته، وأرسل تفاصيل مختصرة مباشرة إلى فريقنا.",
    formTitle: "أرسل لنا رسالة",
    responseTime: "نسعى للرد خلال 24 ساعة.",
    engagementDesk: "مكتب التواصل المباشر",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    subject: "الموضوع",
    objectives: "رسالتك",
    objectivesPlaceholder:
      "أخبرنا عن مشروعك أو فكرتك أو استفسارك وطريقة يمكننا مساعدتك بها...",
    submit: "إرسال الرسالة",
    sending: "جارٍ الإرسال...",
    success: "تم إرسال طلبك إلى خدمة النموذج.",
    error: "تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى أو استخدام البريد الإلكتروني.",
    emailNotice: "سيُفتح تطبيق البريد مع رسالتك موجهة إلى فريقنا.",
    directEmailEyebrow: "تفضل البريد الإلكتروني؟",
    directEmailTitle: "أرسل لنا رسالة مباشرة",
    directEmailNote: "تفاصيل مشروعك تبقى خاصة.",
    directEmailLabel: "البريد الإلكتروني المباشر",
    required: "مطلوب",
  },
} as const;

export default function ContactPageContent() {
  const { language } = useLanguage();
  const copy = contactCopy[language];
  const [emailNoticeVisible, setEmailNoticeVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");

  async function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("objectives") ?? ""),
      language,
    };
    const body = [
      `${copy.fullName}: ${payload.fullName}`,
      `${copy.email}: ${payload.email}`,
      `${copy.phone}: ${payload.phone}`,
      `${copy.subject}: ${payload.subject}`,
      `${copy.objectives}: ${payload.message}`,
    ].join("\n");

    const endpoint = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_ENDPOINT?.trim();
    if (!endpoint) {
      track("contact_submit_fallback", { method: "email" });
      window.location.href = `mailto:abdullahghiath2003@gmail.com?subject=${encodeURIComponent(payload.subject || "AXIVO contact message")}&body=${encodeURIComponent(body)}`;
      setEmailNoticeVisible(true);
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus("idle");
    setEmailNoticeVisible(false);

    try {
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: new URLSearchParams({
          payload: JSON.stringify(payload),
        }).toString(),
      });
      form.reset();
      setSubmissionStatus("success");
      track("contact_submit", { method: "form_endpoint" });
    } catch {
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="contact-page" id="page-content">
      <div className="contact-shell">
        <section className="contact-intro" aria-labelledby="contact-title">
          <p className="contact-eyebrow"><span />{copy.eyebrow}</p>
          <h1 id="contact-title">
            {copy.titleStart}
            <span>{copy.titleEnd}</span>
          </h1>
          <p className="contact-intro__body">{copy.intro}</p>
        </section>

        <section className="contact-main" aria-label={copy.formTitle}>
          <div className="contact-form-panel">
            <div className="contact-form-panel__heading">
              <div>
                <h2>{copy.formTitle}</h2>
                <p><ShieldCheck size={12} aria-hidden="true" />{copy.responseTime}</p>
              </div>
              <span>{copy.engagementDesk}</span>
            </div>

            <form className="contact-form" onSubmit={submitBrief}>
              <div className="contact-fields">
                <label>
                  <span>{copy.fullName} <b>*</b></span>
                  <input autoComplete="name" name="fullName" placeholder="Your name" required />
                </label>
                <label>
                  <span>{copy.email} <b>*</b></span>
                  <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
                </label>
                <label>
                  <span>{copy.phone}</span>
                  <input autoComplete="tel" name="phone" placeholder="+20 000 000 0000" type="tel" />
                </label>
                <label>
                  <span>{copy.subject} <b>*</b></span>
                  <input name="subject" placeholder="How can we help?" required />
                </label>
              </div>

              <label className="contact-objectives">
                <span>{copy.objectives}</span>
                <textarea name="objectives" placeholder={copy.objectivesPlaceholder} rows={6} required />
              </label>

              <button className="contact-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? copy.sending : copy.submit}<ArrowRight size={15} aria-hidden="true" />
              </button>
              {emailNoticeVisible && <p className="contact-email-notice" role="status">{copy.emailNotice}</p>}
              {submissionStatus === "success" && <p className="contact-email-notice" role="status">{copy.success}</p>}
              {submissionStatus === "error" && <p className="contact-email-notice contact-email-notice--error" role="alert">{copy.error}</p>}
            </form>
          </div>

          <aside className="contact-message-card" aria-label={copy.directEmailLabel}>
            <span className="contact-message-card__icon"><Mail size={18} aria-hidden="true" /></span>
            <p>{copy.directEmailEyebrow}</p>
            <h2>{copy.directEmailTitle}</h2>
            <a href="mailto:abdullahghiath2003@gmail.com">
              abdullahghiath2003@gmail.com
            </a>
            <span className="contact-message-card__note">
              <ShieldCheck size={12} aria-hidden="true" /> {copy.directEmailNote}
            </span>
          </aside>
        </section>
      </div>
    </main>
  );
}
