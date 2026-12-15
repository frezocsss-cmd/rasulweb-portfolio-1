import { useMemo } from "react";
import { usePreferences } from "../context/usePreferences";
import useReveal from "../hooks/useReveal";

export default function About() {
  const { t } = usePreferences();
  const reveal = useReveal();
  const words = useMemo(() => t.about.description.split(/\s+/), [t.about.description]);

  const cards = [
    {
      label: t.personal.labels.fullName,
      value: t.site.owner,
      note: t.personal.roleValue,
    },
    {
      label: t.personal.labels.location,
      value: t.personal.locationValue,
      note: `${t.personal.labels.education} — ${t.personal.educationValue}`,
    },
    {
      label: t.hero.available,
      value: t.site.location,
      note: t.site.servicesLine,
    },
  ];

  return (
    <section id="about" className="aw-section aw-about">
      <div className="aw-container aw-about-grid">
        <div className="aw-reveal aw-in">
          <span className="aw-kicker">{t.about.kicker}</span>
          <h2 className="aw-section-title" style={{ marginTop: 16 }}>
            {t.about.titleLead} <em className="aw-italic">{t.about.titleAccent}</em>
            {t.about.titleTail}
          </h2>
          <p
            ref={reveal.ref}
            className={`aw-about-text aw-about-words ${reveal.visible ? "aw-in" : ""}`}
          >
            {words.map((word, index) => (
              <span key={`${word}-${index}`} style={{ transitionDelay: `${Math.min(index * 22, 900)}ms` }}>
                {word}&nbsp;
              </span>
            ))}
          </p>
          <div className="aw-info-cards">
            {cards.map((card) => (
              <div className="aw-info-card aw-glass" key={card.label}>
                <small>{card.label}</small>
                <strong>{card.value}</strong>
                <p>{card.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="aw-code-card">
          <div className="aw-code-inner">
            <div><span className="aw-c">// {t.about.code.role}</span></div>
            <div><span className="aw-k">const</span> developer = {"{"}</div>
            <div>&nbsp;&nbsp;name: <span className="aw-v">"{t.about.code.name}"</span>,</div>
            <div>&nbsp;&nbsp;role: <span className="aw-v">"{t.about.code.role}"</span>,</div>
            <div>&nbsp;&nbsp;approach: <span className="aw-v">"{t.about.code.approach}"</span>,</div>
            <div>&nbsp;&nbsp;status: <span className="aw-v">"{t.about.code.status}"</span></div>
            <div>{"};"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
