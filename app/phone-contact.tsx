const phoneNumber = "0531 528 95 05";
const telephoneHref = "tel:+905315289505";

export function PhoneLink({ placement }: { placement: "header" | "mobile" }) {
  return (
    <a
      className={`phone-contact-link phone-contact-${placement}`}
      href={telephoneHref}
      data-phone-click={placement}
      aria-label={`Hemen ara: ${phoneNumber}`}
      title={phoneNumber}
    >
      <span className="phone-contact-icon" aria-hidden="true">☎</span>
      <span>Hemen Ara</span>
    </a>
  );
}

export default function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Hızlı iletişim">
      <PhoneLink placement="mobile" />
      <a className="mobile-contact-support" href="/#iletisim">
        Destek Al <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
