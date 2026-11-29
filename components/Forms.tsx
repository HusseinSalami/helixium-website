"use client";

import { FormEvent, useEffect, useState } from "react";
import { trackConversion } from "./Tracking";

function submitOrMailto(event: FormEvent<HTMLFormElement>, endpoint: string, subject: string) {
  if (endpoint) return;
  event.preventDefault();
  const form = event.currentTarget;
  const values = new URLSearchParams();
  new FormData(form).forEach((value, key) => values.set(key, String(value)));
  window.location.href = `mailto:info@helixiumsolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(values.toString())}`;
}

export function ContactForm({ endpoint, interest = "ERP", locale = "en" }: { endpoint: string; interest?: string; locale?: string }) {
  const [selectedInterest, setSelectedInterest] = useState(interest);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("interest");
    if (value && ["ERP", "MatchPulse", "Agentic AI", "Custom software"].includes(value)) setSelectedInterest(value);
  }, []);
  const copy = locale === "ar" ? { name: "الاسم", company: "الشركة", email: "البريد الإلكتروني", phone: "الهاتف", country: "البلد", interest: "الاهتمام", message: "الرسالة", submit: "إرسال الطلب", sending: "جارٍ الإرسال...", success: "تم إرسال رسالتك.", error: "تعذر إرسال الرسالة. حاول مرة أخرى.", options: [["ERP", "ERP"], ["MatchPulse", "MatchPulse"], ["Agentic AI", "الذكاء الاصطناعي الوكيلي"], ["Custom software", "البرمجيات المخصصة"]] } : locale === "fr" ? { name: "Nom", company: "Entreprise", email: "E-mail", phone: "Téléphone", country: "Pays", interest: "Sujet", message: "Votre message", submit: "Envoyer la demande", sending: "Envoi...", success: "Votre message a été envoyé.", error: "Le message n'a pas pu être envoyé. Réessayez.", options: [["ERP", "ERP"], ["MatchPulse", "MatchPulse"], ["Agentic AI", "IA agentique"], ["Custom software", "Logiciel sur mesure"]] } : { name: "Name", company: "Company", email: "Email", phone: "Phone", country: "Country", interest: "Interest", message: "Message", submit: "Send enquiry", sending: "Sending...", success: "Your message was sent.", error: "The message could not be sent. Please try again.", options: [["ERP", "ERP"], ["MatchPulse", "MatchPulse"], ["Agentic AI", "Agentic AI"], ["Custom software", "Custom software"]] };
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    if (!endpoint) {
      submitOrMailto(event, endpoint, "Helixium website enquiry");
      return;
    }
    const form = event.currentTarget;
    const endpointUrl = new URL(endpoint, window.location.href);
    if (endpointUrl.origin !== window.location.origin) return;
    event.preventDefault();
    setStatus("sending");
    try {
      const values = new URLSearchParams();
      new FormData(form).forEach((value, key) => values.set(key, String(value)));
      const response = await fetch(endpoint, { method: "POST", body: values, headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" } });
      if (!response.ok) throw new Error("Contact form request failed");
      trackConversion("contactForm", { method: "contact_form", interest: selectedInterest });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };
  return <form action={endpoint || "mailto:info@helixiumsolutions.com?subject=Helixium%20website%20enquiry"} method="post" encType={endpoint ? undefined : "text/plain"} onSubmit={handleSubmit}><div className="form-grid">
    <div className="field"><label htmlFor="name">{copy.name}</label><input id="name" name="name" autoComplete="name" required /></div>
    <div className="field"><label htmlFor="company">{copy.company}</label><input id="company" name="company" autoComplete="organization" required /></div>
    <div className="field"><label htmlFor="email">{copy.email}</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
    <div className="field"><label htmlFor="phone">{copy.phone}</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
    <div className="field"><label htmlFor="country">{copy.country}</label><input id="country" name="country" autoComplete="country-name" /></div>
    <div className="field"><label htmlFor="interest">{copy.interest}</label><select id="interest" name="interest" value={selectedInterest} onChange={(event) => setSelectedInterest(event.target.value)}>{copy.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
    <div className="field full"><label htmlFor="message">{copy.message}</label><textarea id="message" name="message" required /></div>
    <div className="field full"><button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? copy.sending : copy.submit} <span aria-hidden="true">↗</span></button></div>
    {status === "success" && <p className="form-status form-status-success" role="status">{copy.success}</p>}
    {status === "error" && <p className="form-status form-status-error" role="alert">{copy.error}</p>}
  </div></form>;
}

