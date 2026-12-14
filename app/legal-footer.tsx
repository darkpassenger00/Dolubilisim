"use client";

export function CookieSettingsButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("dolu:cookie-preferences"))}>Çerez tercihleri</button>;
}
export default function LegalFooter() {
  return <nav className="dolu-legal-footer" aria-label="Gizlilik ve yasal bilgiler">
    <a href="/gizlilik/">Gizlilik Politikası</a>
    <a href="/kvkk/">KVKK Aydınlatma Metni</a>
    <a href="/cerez-politikasi/">Çerez Politikası</a>
    <CookieSettingsButton />
  </nav>;
}