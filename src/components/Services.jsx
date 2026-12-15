import { usePreferences } from "../context/usePreferences";
import { localizeServices } from "../utils/localize";
import { ArrowRight, ArrowUpRight, ServiceIcon } from "./icons";
import Reveal from "./Reveal";

export default function Services() {
  const { t } = usePreferences();
  const services = localizeServices(t);

  return (
    <section id="services" className="aw-section aw-services">
      <div className="aw-container">
        <div className="aw-section-head">
          <span className="aw-kicker">{t.services.kicker}</span>
          <h2 className="aw-section-title">
            {t.services.titleLead}{" "}
            <em className="aw-italic">{t.services.titleAccent}</em>{" "}
            {t.services.titleTail}
          </h2>
          <p className="aw-section-desc">{t.services.description}</p>
        </div>

        <div className="aw-service-stack">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="aw-service-stack-item"
              style={{ "--i": i }}
            >
              <Reveal delay={30} className="h-full">
                <div className="aw-service-card aw-glass">
                  <div className="aw-service-icon">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <span className="aw-service-more">
                    {t.common.details}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="aw-panel" style={{ marginTop: "26px" }}>
            <div className="aw-panel-copy">
              <span className="aw-panel-kicker">{t.services.whyKicker}</span>
              <h3>{t.services.whyTitle}</h3>
              <p>{t.services.whyText1}</p>
              <p style={{ marginTop: "10px" }}>{t.services.whyText2}</p>
            </div>
            <div className="aw-service-links">
              <a href="#packages" className="aw-service-link">
                {t.services.links.packages}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#additional-services" className="aw-service-link">
                {t.services.links.additional}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="aw-service-link aw-service-link--primary">
                {t.services.links.discuss}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
