import { navLinks, site } from "../config/site";
import { useOrder } from "../context/order";
import { usePreferences } from "../context/usePreferences";
import { GitHub, Instagram, Telegram } from "./icons";

export default function Footer() {
  const { openOrder } = useOrder();
  const { t } = usePreferences();
  const year = new Date().getFullYear();

  const socials = [
    { name: t.contact.channels.telegram.name, href: site.telegram, Icon: Telegram },
    { name: t.contact.channels.channel.name, href: site.telegramChannel, Icon: Telegram },
    { name: "Instagram", href: site.instagram, Icon: Instagram },
    { name: "GitHub", href: site.github, Icon: GitHub },
  ];

  return (
    <footer className="aw-footer">
      <div className="aw-container">
        <div className="aw-footer-top">
          <div>
            <span className="aw-kicker" style={{ color: "var(--aqua)" }}>{site.brand}{site.brandAccent}</span>
            <p style={{ maxWidth: 440, marginTop: 14, lineHeight: 1.8, fontSize: 13 }}>
              {t.site.footerDescription}
            </p>
          </div>
          <div className="aw-footer-links">
            {navLinks.map((link) => (
              <a key={`f-${link.href}-${link.key}`} href={link.href}>
                {t.site.nav[link.key]}
              </a>
            ))}
          </div>
          <div className="aw-footer-socials">
            {socials.map(({ name, href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="aw-wordmark" aria-hidden="true">
          {site.brand}<em>{site.brandAccent}</em>
        </div>

        <div className="aw-footer-bottom">
          <span>© {year} {site.brand}{site.brandAccent}. {t.site.rights}</span>
          <span>{t.site.available}</span>
          <button
            type="button"
            className="aw-btn aw-btn-aqua"
            style={{ minHeight: 38, padding: "0 16px", fontSize: 11 }}
            onClick={openOrder}
          >
            {t.header.order}
          </button>
        </div>
      </div>
    </footer>
  );
}
