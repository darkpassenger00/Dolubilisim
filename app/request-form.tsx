"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { getServicesForAudience, services } from "../lib/site-content.mjs";
import { createEmailDraftHref } from "../lib/contact-draft.mjs";
import { getServiceRequestPrefill } from "../lib/request-prefill.mjs";

type RequestDetails = {
  audience: string;
  service: string;
  urgency: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  supportMethod: string;
  location: string;
  message: string;
};

export default function RequestForm() {
  const [isReady, setIsReady] = useState(false);
  const [status, setStatus] = useState("");
  const [draftHref, setDraftHref] = useState("");
  const [audience, setAudience] = useState<"Bireysel" | "Kurumsal">("Bireysel");
  const [service, setService] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [preferredContact, setPreferredContact] = useState("E-posta");
  const [supportMethod, setSupportMethod] = useState("Kararsızım");
  const phoneRequired = preferredContact !== "E-posta";
  const serviceOptions = getServicesForAudience(audience === "Bireysel" ? "individual" : "business");

  useEffect(() => {
    setIsReady(true);
    const prefill = getServiceRequestPrefill(new URLSearchParams(window.location.search).get("hizmet"), services);
    if (prefill) {
      setAudience(prefill.audience as "Bireysel" | "Kurumsal");
      setService(prefill.service);
    }
  }, []);

  function handleAudienceChange(event: ChangeEvent<HTMLSelectElement>) {
    setAudience(event.currentTarget.value as "Bireysel" | "Kurumsal");
    setService("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const request: RequestDetails = {
      audience: String(values.get("audience") || ""),
      service: String(values.get("service") || ""),
      urgency: String(values.get("urgency") || ""),
      name: String(values.get("name") || "").trim(),
      email: String(values.get("email") || "").trim(),
      phone: String(values.get("phone") || "").trim(),
      preferredContact: String(values.get("preferredContact") || ""),
      supportMethod: String(values.get("supportMethod") || ""),
      location: String(values.get("location") || "").trim(),
      message: String(values.get("message") || "").trim(),
    };

    const emptyField = !request.name ? "name" : !request.message ? "message" : phoneRequired && !request.phone ? "phone" : request.supportMethod === "Yerinde destek" && !request.location ? "location" : null;
    if (emptyField) {
      setDraftHref("");
      setStatus("Lütfen ad soyad, talep açıklaması ve gerekiyorsa telefon alanını doldurun. Yalnızca boşluk kullanılamaz.");
      const control = event.currentTarget.elements.namedItem(emptyField);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    const href = createEmailDraftHref(process.env.NEXT_PUBLIC_CONTACT_EMAIL, request);
    setDraftHref(href);
    window.location.href = href;
    setStatus(
      process.env.NEXT_PUBLIC_CONTACT_EMAIL
        ? "E-posta taslağı açılmaya çalışılıyor. E-postayı kontrol edip göndermek size kalır."
        : "Dolu Bilişim e-posta adresi henüz tanımlı değil; taslağın alıcı alanını siz doldurun.",
    );
  }

  function invalidateDraft() {
    if (!draftHref) return;
    setDraftHref("");
    setStatus("Bilgileriniz değişti. Güncel bilgilerle e-posta taslağını yeniden oluşturun.");
  }

  return (
    <form className="request-form" onSubmit={handleSubmit} onChange={invalidateDraft}>
      <div className="form-intro"><span className="form-step">TALEP FORMU / 01</span><p>İhtiyacınızı kısaca anlatın. Bilgileriniz bu sitede kaydedilmez; e-posta taslağı cihazınızda açılır.</p></div>
      <noscript><p className="form-privacy">E-posta taslağı oluşturmak için tarayıcınızda JavaScript’i etkinleştirin. Bu form JavaScript kapalıyken bilgi göndermez.</p></noscript>
      <fieldset className="form-grid" disabled={!isReady} aria-label="Destek talebi bilgileri" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <label>Müşteri türü <span className="optional-label">Zorunlu</span>
          <select name="audience" value={audience} onChange={handleAudienceChange} required><option>Bireysel</option><option>Kurumsal</option></select>
        </label>
        <label>Hizmet alanı <span className="optional-label">Zorunlu</span>
          <select name="service" value={service} onChange={(event) => setService(event.currentTarget.value)} required><option value="" disabled>Seçim yapın</option>{serviceOptions.map((option) => <option key={option.id}>{option.title}</option>)}<option>Diğer / Emin değilim</option></select>
        </label>
        <label>Destek yöntemi
          <select name="supportMethod" value={supportMethod} onChange={(event) => setSupportMethod(event.currentTarget.value)}><option>Kararsızım</option><option>Uzaktan destek</option><option>Yerinde destek</option></select>
          <span className="optional-label">Uzaktan hizmet Türkiye genelinde sunulur.</span>
        </label>
        {supportMethod !== "Uzaktan destek" && <label className={supportMethod === "Yerinde destek" ? "form-wide" : ""}>İl / ilçe <span className="optional-label">{supportMethod === "Yerinde destek" ? "Yerinde destek için zorunlu" : "Yerinde destek düşünüyorsanız yazın"}</span>
          <input name="location" maxLength={120} autoComplete="address-level2" placeholder="Örn. Çayırova / Kocaeli" required={supportMethod === "Yerinde destek"} />
        </label>}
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
          <textarea aria-describedby="request-message-help request-message-count" name="message" rows={4} maxLength={1800} onChange={(event) => setMessageLength(event.currentTarget.value.length)} placeholder="Nasıl yardımcı olabiliriz? Lütfen parola gibi hassas bilgileri yazmayın." required />
          <span id="request-message-help" className="optional-label">Kullandığınız cihazı veya uygulamayı, sorunun ne zaman başladığını ve varsa hata mesajını kısaca belirtin. Yeni bir hizmet istiyorsanız hedefinizi anlatın. En fazla 1800 karakter; parola veya doğrulama kodu paylaşmayın.</span>
          <span id="request-message-count" className="message-counter" aria-live="polite">{messageLength}/1800 karakter</span>
        </label>
        <label className="urgency-field">Öncelik
          <select name="urgency" defaultValue="Normal" aria-describedby="request-urgency-help"><option>Normal</option><option>Acil</option></select>
          <span id="request-urgency-help" className="optional-label">İşinizi durduran bir sorun varsa Acil seçin ve etkisini talebinizde belirtin. İlk yanıt süresi, sorunun çözüm süresi değildir.</span>
        </label>
        <div className="form-submit-wrap"><button className="button button-primary form-submit" type="submit" aria-describedby="request-send-help">E-posta taslağı oluştur <span aria-hidden="true">↗</span></button></div>
      </fieldset>
      <p id="request-send-help" className="form-privacy">E-postanız otomatik gönderilmez. Açılan taslağı inceleyip gönderme işlemini siz yaparsınız. Ekran görüntüsü veya hata dosyası eklemek isterseniz, açılan e-posta uygulamasında ekleyebilirsiniz. Göndermeden önce eklerdeki parola ve doğrulama kodlarını gizleyin.</p>
      <p className="form-status" role="status" aria-live="polite">
        {status}
        {draftHref && <><br /><a className="form-draft-retry" href={draftHref}>E-posta taslağını yeniden aç <span aria-hidden="true">↗</span></a><br /><span>Taslak açılmadıysa cihazınızda bir e-posta uygulaması ve hesabı tanımlı olduğunu kontrol edip yeniden deneyin.</span></>}
      </p>
    </form>
  );
}
