import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "../config/site";
import { useOrder } from "../context/order";
import { usePreferences } from "../context/usePreferences";
import { telegramOrderLink } from "../utils/telegram";
import { ArrowUpRight, Check, Copy, GitHub, Instagram, Phone, Telegram } from "./icons";

export default function Contact() {
  const { openOrder } = useOrder();
  const { t } = usePreferences();
  const [copied, setCopied] = useState(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (key, value) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement("textarea");
        field.value = value;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      setCopied(key);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard unavailable — links remain usable */
    }
  }, []);

  const submit = useCallback(
    (event) => {
      event.preventDefault();
      const trimmedName = name.trim();
      const trimmedMessage = message.trim();
      if (!trimmedName || !trimmedMessage) return;
      const text = `${t.aqua.contact.write} — ${trimmedName}\n\n${trimmedMessage}`;
      window.open(telegramOrderLink(text, site.orderUsername), "_blank", "noopener,noreferrer");
    },
    [name, message, t.aqua.contact.write]
  );

  const channels = [
    { key: "telegram", label: t.contact.channels.telegram.name, value: "@rasulweb_uz", copy: "@rasulweb_uz", href: site.telegram, Icon: Telegram },
    { key: "channel", label: t.contact.channels.channel.name, value: "@devbyrasul", copy: "@devbyrasul", href: site.telegramChannel, Icon: Telegram },
    { key: "instagram", label: t.contact.channels.instagram.name, value: "rsbecv", copy: "rsbecv", href: site.instagram, Icon: Instagram },
    { key: "github", label: "GitHub", value: "frezocsss-cmd", copy: site.github, href: site.github, Icon: GitHub },
    { key: "phone", label: t.aqua.contact.phone, value: site.phone, copy: site.phone, href: site.phoneHref, Icon: Phone },
  ];

  return (
    <section id="contact" className="aw-section aw-contact">
      <span className="aw-contact-orb one" aria-hidden="true" />
      <span className="aw-contact-orb two" aria-hidden="true" />
      <div className="aw-container aw-contact-grid">
        <div>
          <span className="aw-kicker">{t.contact.kicker}</span>
          <h2 className="aw-contact-title">
            {t.contact.titleLead} <em className="aw-italic">{t.contact.titleAccent}</em>
            {t.contact.titleTail}
          </h2>
          <p className="aw-contact-desc">{t.contact.description}</p>
        </div>

        <div>
          <div className="aw-contact-cards">
            {channels.map(({ key, label, value, copy: copyValue, href, Icon }) => (
              <div className="aw-contact-card aw-glass" key={key}>
                <button
                  type="button"
                  className="aw-copy-btn"
                  onClick={() => copy(key, copyValue)}
                  title={t.aqua.contact.copy}
                  aria-label={`${t.aqua.contact.copy}: ${value}`}
                >
                  {copied === key ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <div>
                  <small>{label}</small>
                  <strong>
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                      <Icon className="mr-2 inline-block h-4 w-4 align-[-2px]" />
                      {value}
                    </a>
                  </strong>
                </div>
                <small>{copied === key ? t.aqua.contact.copied : t.aqua.contact.copy}</small>
              </div>
            ))}
          </div>

          <form className="aw-contact-form aw-glass" onSubmit={submit}>
            <h3>{t.aqua.contact.write}</h3>
            <label className="aw-field">
              <span>{t.order.firstName}</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.order.firstNamePlaceholder}
                required
              />
            </label>
            <label className="aw-field">
              <span>{t.order.extraLabel}</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t.order.extraPlaceholder}
                required
              />
            </label>
            <p className="aw-form-note">{t.aqua.contact.formNote}</p>
            <button type="submit" className="aw-btn aw-btn-aqua">
              {t.aqua.contact.write}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>

          <button type="button" className="aw-btn aw-btn-glass" style={{ marginTop: 14 }} onClick={openOrder}>
            {t.common.sendRequest}
          </button>
        </div>
      </div>
    </section>
  );
}
