"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const ANALYTICS_ENABLED: boolean = false; // Activate only after legal review and verified transfer safeguards.
const ID = "G-01C76HYEE0";
const KEY = "dolu-analytics-consent-v2";
const DISABLE = `ga-disable-${ID}`;
type Choice = "accepted" | "rejected";
type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag; [key: string]: unknown };
function win() { return window as unknown as AnalyticsWindow; }
function choice(): Choice | null {
  try { const v = localStorage.getItem(KEY); return v === "accepted" || v === "rejected" ? v : null; } catch { return null; }
}
function clearCookies() {
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0].trim();
    if (!/^_ga(?:_|$)/.test(name)) continue;
    const expired = `${name}=; Max-Age=0; path=/; Secure; SameSite=Lax`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=dolubilisim.com`;
    document.cookie = `${expired}; domain=${location.hostname}`;
  }
}
function start() {
  if (!ANALYTICS_ENABLED) return;
  if (choice() !== "accepted") return;
  const w = win();
  w[DISABLE] = false;
  if (document.getElementById("dolu-ga4")) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("consent", "update", { analytics_storage: "granted" });
  w.gtag("js", new Date());
  w.gtag("config", ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_flags: "SameSite=Lax;Secure", page_location: location.origin + location.pathname, page_referrer: safeReferrer() });
  const script = document.createElement("script");
  script.id = "dolu-ga4"; script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(script);
}
function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin + "/" : ""; } catch { return ""; }
}
export function trackLead() { track("generate_lead"); }
function track(event: string, params: Record<string, string> = {}) {
  if (!ANALYTICS_ENABLED || typeof window === "undefined" || choice() !== "accepted") return;
  try { win().gtag?.("event", event, { ...params, send_to: ID, page_location: location.origin + location.pathname, page_referrer: safeReferrer() }); } catch { /* Analytics must never interrupt a form submission. */ }
}
let lastPage = "";
export default function AnalyticsConsent() {
  const pathname = usePathname();
  const [selected, setSelected] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const saved = ANALYTICS_ENABLED ? choice() : null; setSelected(saved); setOpen(ANALYTICS_ENABLED && !saved); setReady(true);
    const openPreferences = () => setOpen(true); window.addEventListener("dolu:cookie-preferences", openPreferences);
    if (saved === "accepted") start();
    else { win()[DISABLE] = true; clearCookies(); }
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY || e.key === null) { win()[DISABLE] = true; if (choice() !== "accepted") clearCookies(); location.reload(); }
    };
    const onClick = (e: MouseEvent) => {
      const phoneLink = e.target instanceof Element ? e.target.closest("a[data-phone-click]") : null;
      const placement = phoneLink?.getAttribute("data-phone-click");
      if (placement === "header" || placement === "mobile") {
        track("phone_click", { placement });
        return;
      }
      const link = e.target instanceof Element ? e.target.closest("a.web-package-cta") : null;
      if (!link) return;
      const href = link.getAttribute("href"); if (!href) return;
      const id = new URL(href, location.origin).searchParams.get("paket");
      if (id && ["baslangic", "orta", "profesyonel"].includes(id)) track("package_select", { package_id: id });
    };
    window.addEventListener("storage", onStorage);
    document.addEventListener("click", onClick, true);
    return () => { window.removeEventListener("dolu:cookie-preferences", openPreferences); window.removeEventListener("storage", onStorage); document.removeEventListener("click", onClick, true); };
  }, []);
  useEffect(() => {
    if (!ready || selected !== "accepted" || !pathname || lastPage === pathname) return;
    start();
    lastPage = pathname;
    track("page_view", { page_title: document.title });
  }, [ready, selected, pathname]);
  function save(next: Choice) {
    setError("");
    try { localStorage.setItem(KEY, next); } catch { setError("Tarayıcınız tercihi saklayamadı. Analitik izni etkinleştirilmedi."); win()[DISABLE] = true; return; }
    const wasActive = !!document.getElementById("dolu-ga4");
    setSelected(next); setOpen(false);
    if (next === "accepted") { start(); }
    else { win()[DISABLE] = true; clearCookies(); if (wasActive) location.reload(); }
  }
  if (!ready) return null;
  if (!ANALYTICS_ENABLED) return <aside className="dolu-cookie" aria-label="Çerez tercihleri">
    {open ? <section className="dolu-cookie-panel" aria-labelledby="dolu-cookie-title">
      <h2 id="dolu-cookie-title">Çerez tercihleri</h2>
      <p>Google Analytics şu anda kapalıdır. Analitik çerezler için izin istenmez ve analitik veri gönderilmez.</p>
      <p><a href="/cerez-politikasi/">Çerez Politikası</a> · <a href="/kvkk/">KVKK Aydınlatma Metni</a></p>
      <button className="dolu-cookie-close" type="button" onClick={() => setOpen(false)}>Kapat</button>
    </section> : null}
  </aside>;
  return <aside className="dolu-cookie" aria-label="Çerez tercihleri">
    {open ? <section className="dolu-cookie-panel" aria-labelledby="dolu-cookie-title">
      <h2 id="dolu-cookie-title">Çerez tercihleri</h2>
      <p>İzninizle Google Analytics kullanarak ziyaretleri, telefon bağlantısı tıklamalarını, paket seçimlerini ve başarılı talep gönderimlerini ölçeriz. Analitik çerezleri isteğe bağlıdır. Tercihinizi bu panelden istediğiniz zaman değiştirebilirsiniz.</p>
      <p>Reddetmeniz sitenin ve destek formunun çalışmasını etkilemez. Formda yazdığınız kişisel bilgiler analitik etkinliklerine eklenmez.</p>
      <p><a href="/cerez-politikasi/">Çerez Politikası</a> · <a href="/kvkk/">KVKK Aydınlatma Metni</a></p>
      <div className="dolu-cookie-actions"><button type="button" onClick={() => save("rejected")}>Reddet</button><button type="button" onClick={() => save("accepted")}>Kabul et</button></div>
      {error && <p role="alert">{error}</p>}
      {selected && <button className="dolu-cookie-close" type="button" onClick={() => setOpen(false)}>Kapat</button>}
    </section> : <button className="dolu-cookie-toggle" type="button" onClick={() => setOpen(true)}>Çerez tercihleri</button>}
  </aside>;
}