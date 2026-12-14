"use client";
import { trackLead } from "./analytics-consent";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { getServicesForAudience, services } from "../lib/site-content.mjs";
import { getServiceRequestPrefill } from "../lib/request-prefill.mjs";

type RequestDetails = {
  audience: string;
  service: string;
  urgency: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  message: string;
  website: string;
};

export default function RequestForm() {
  const [isReady, setIsReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const packageMessageField = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");
  const [audience, setAudience] = useState<"Bireysel" | "Kurumsal">("Bireysel");
  const [service, setService] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [preferredContact, setPreferredContact] = useState("E-posta");
  const phoneRequired = preferredContact !== "E-posta";
  const serviceOptions = getServicesForAudience(audience === "Bireysel" ? "individual" : "business");

  useEffect(() => {
    setIsReady(true);
    const params = new URLSearchParams(window.location.search);
    const prefill = getServiceRequestPrefill(params.get("hizmet"), services);
    const selectedPackage = [
      { id: "baslangic", name: "Başlangıç" },
      { id: "orta", name: "Orta" },
      { id: "profesyonel", name: "Profesyonel" },
    ].find((plan) => plan.id === params.get("paket"));
    if (selectedPackage && params.get("hizmet") === "web-design" && packageMessageField.current) {
      const message = `${selectedPackage.name} web sitesi paketi için teklif almak istiyorum.`;
      packageMessageField.current.value = message;
      setMessageLength(message.length);
    }
    if (prefill) {
      setAudience(prefill.audience as "Bireysel" | "Kurumsal");
      setService(prefill.service);
    }
  }, []);

  function handleAudienceChange(event: ChangeEvent<HTMLSelectElement>) {
    setAudience(event.currentTarget.value as "Bireysel" | "Kurumsal");
    setService("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const request: RequestDetails = {
      audience: String(values.get("audience") || ""),
      service: String(values.get("service") || ""),
      urgency: String(values.get("urgency") || ""),
      name: String(values.get("name") || "").trim(),
      email: String(values.get("email") || "").trim(),
      phone: String(values.get("phone") || "").trim(),
      preferredContact: String(values.get("preferredContact") || ""),
      message: String(values.get("message") || "").trim(),
      website: String(values.get("website") || ""),
    };

    const emptyField = !request.name ? "name" : !request.message ? "message" : phoneRequired && !request.phone ? "phone" : null;
    if (emptyField) {
      setStatus("Lütfen ad soyad, talep açıklaması ve gerekiyorsa telefon alanını doldurun. Yalnızca boşluk kullanılamaz.");
      const control = form.elements.namedItem(emptyField);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setStatus("Talebiniz gönderiliyor…");
    try {
      const response = await fetch("/support.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        credentials: "same-origin",
        cache: "no-store",
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setStatus(typeof result?.message === "string" ? result.message : "Talebiniz gönderilemedi. Lütfen daha sonra tekrar deneyin veya destek@dolubilisim.com adresine yazın.");
        return;
      }
      trackLead();
      form.reset();
      setAudience("Bireysel");
      setService("");
      setPreferredContact("E-posta");
      setMessageLength(0);
      setStatus("Talebiniz başarıyla gönderildi. Sizinle en kısa sürede iletişime geçeceğiz.");
    } catch {
      setStatus("Gönderim sonucu doğrulanamadı. Lütfen hemen tekrar göndermeden önce destek@dolubilisim.com adresinden bize ulaşın.");
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} onChange={() => { if (!submitting.current) setStatus(""); }}>
      <div className="form-intro"><span className="form-step">TALEP FORMU / 01</span><p>İhtiyacınızı kısaca anlatın. Talebiniz ve iletişim bilgileriniz destek ekibimize e-posta ile iletilir.</p></div>
      <noscript><p className="form-privacy">Talep göndermek için tarayıcınızda JavaScript’i etkinleştirin veya destek@dolubilisim.com adresine yazın.</p></noscript>
      <p className="form-privacy dolu-form-legal">Bilgilerinizi girmeden önce <a href="/kvkk/">KVKK Aydınlatma Metni</a> ve <a href="/gizlilik/">Gizlilik Politikası</a> taslaklarını inceleyebilirsiniz.</p>
      <fieldset className="form-grid" disabled={!isReady || isSubmitting} aria-label="Destek talebi bilgileri" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label>Web sitesi<input name="website" tabIndex={-1} autoComplete="off" maxLength={300} /></label>
        </div>
        <label>Müşteri türü <span className="optional-label">Zorunlu</span>
          <select name="audience" value={audience} onChange={handleAudienceChange} required><option>Bireysel</option><option>Kurumsal</option></select>
        </label>
        <label>Hizmet alanı <span className="optional-label">Zorunlu</span>
          <select name="service" value={service} onChange={(event) => setService(event.currentTarget.value)} required><option value="" disabled>Seçim yapın</option>{serviceOptions.map((option) => <option key={option.id}>{option.title}</option>)}<option>Diğer / Emin değilim</option></select>
        </label>
        <label>Ad soyad <span className="optional-label">Zorunlu</span>
          <input name="name" maxLength={120} autoComplete="name" placeholder="Adınız ve soyadınız" required />
        </label>
        <label>E-posta adresi <span className="optional-label">Zorunlu</span>
          <input name="email" maxLength={254} type="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="ornek@email.com" required />
        </label>
        <label>Telefon <span className="optional-label">{phoneRequired ? "Seçtiğiniz iletişim yöntemi için gerekli" : "İsteğe bağlı"}</span>
          <input name="phone" maxLength={40} type="tel" autoComplete="tel" placeholder="05__ ___ __ __" required={phoneRequired} />
        </label>
        <label>İletişim tercihi
          <select name="preferredContact" value={preferredContact} onChange={(event) => setPreferredContact(event.currentTarget.value)}><option>E-posta</option><option>Telefon</option><option>WhatsApp</option></select>
        </label>
        <label className="form-wide">Talebiniz <span className="optional-label">Zorunlu</span>
          <textarea ref={packageMessageField} aria-describedby="request-message-help request-message-count" name="message" rows={4} maxLength={1800} onChange={(event) => setMessageLength(event.currentTarget.value.length)} placeholder="Nasıl yardımcı olabiliriz? Lütfen parola gibi hassas bilgileri yazmayın." required />
          <span id="request-message-help" className="optional-label">Kullandığınız cihazı veya uygulamayı, sorunun ne zaman başladığını ve varsa hata mesajını kısaca belirtin. Yeni bir hizmet istiyorsanız hedefinizi anlatın. En fazla 1800 karakter; parola veya doğrulama kodu paylaşmayın.</span>
          <span id="request-message-count" className="message-counter" aria-live="polite">{messageLength}/1800 karakter</span>
        </label>
        <label className="urgency-field">Öncelik
          <select name="urgency" defaultValue="Normal" aria-describedby="request-urgency-help"><option>Normal</option><option>Acil</option></select>
          <span id="request-urgency-help" className="optional-label">İşinizi durduran bir sorun varsa Acil seçin ve etkisini talebinizde belirtin. İlk yanıt süresi, sorunun çözüm süresi değildir.</span>
        </label>
        <div className="form-submit-wrap"><button className="button button-primary form-submit" type="submit" aria-describedby="request-send-help" disabled={!isReady || isSubmitting}>{isSubmitting ? "Gönderiliyor…" : "Talebi gönder"} <span aria-hidden="true">↗</span></button></div>
      </fieldset>
      <p id="request-send-help" className="form-privacy">Gönderdiğiniz bilgiler destek talebinizi değerlendirmek ve sizinle iletişim kurmak için kullanılır. Dosya eklemeniz gerekiyorsa destek@dolubilisim.com adresine e-posta gönderebilirsiniz. Parola ve doğrulama kodu paylaşmayın.</p>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}