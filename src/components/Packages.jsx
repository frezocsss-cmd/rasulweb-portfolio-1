import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "../config/site";
import { usePreferences } from "../context/usePreferences";
import { localizePackages } from "../utils/localize";
import { buildMonthlyPlanMessage, telegramOrderLink } from "../utils/telegram";
import { ArrowLeft, ArrowRight, Check, Sparkle, Telegram } from "./icons";
import Reveal from "./Reveal";

function PlanCard({ plan, index, t, format }) {
  const href = telegramOrderLink(
    buildMonthlyPlanMessage(plan, t.packages.message),
    site.orderUsername
  );

  return (
    <article
      className={`aw-plan-card ${plan.recommended ? "aw-plan-card--featured" : ""}`}
    >
      <div className="aw-plan-top">
        <h3 className="aw-plan-name">{plan.name}</h3>
        {plan.recommended ? (
          <span className="aw-plan-badge">
            <Sparkle className="h-3 w-3 shrink-0" />
            <span className="hidden min-[400px]:inline">{t.packages.recommended}</span>
            <span className="min-[400px]:hidden">{t.packages.recommendedShort}</span>
          </span>
        ) : (
          <span className="aw-plan-index">{String(index + 1).padStart(2, "0")}</span>
        )}
      </div>

      <p className="aw-plan-tagline">{plan.tagline}</p>
      <p className="aw-plan-summary">{plan.summary}</p>

      <div className="aw-plan-price">
        <strong>{plan.priceLabel}</strong>
        <span className="cur">{plan.currency}</span>
        <span className="per">{t.packages.perMonth}</span>
      </div>

      <div className="aw-plan-rule" aria-hidden="true" />

      <ul className="aw-plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <span className="aw-plan-check">
              <Check className="h-3 w-3" />
            </span>
            <span className="min-w-0 break-words">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="aw-plan-actions">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={format(t.packages.chooseAria, { name: plan.name })}
          className={`aw-btn ${plan.recommended ? "aw-btn-primary" : "aw-btn-glass"}`}
        >
          <Telegram className="h-4 w-4" />
          <span>{t.packages.choose}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
        <p className="aw-plan-cta-note">{t.packages.telegramNote}</p>
        <a href="#contact" className="aw-plan-discuss">
          {t.common.discuss}
          <ArrowRight className="h-3 w-3" />
        </a>
      </div>
    </article>
  );
}

function PlanCarousel({ plans, t, format }) {
  const count = plans.length;
  const proIndex = Math.max(
    plans.findIndex((plan) => plan.recommended),
    0
  );
  const slides = [...plans, ...plans, ...plans];
  const [pos, setPos] = useState(count + proIndex);
  const [animate, setAnimate] = useState(true);
  const [drag, setDrag] = useState(0);
  const touch = useRef({ active: false, startX: 0, startY: 0, locked: null });
  const dragRef = useRef(0);
  const posRef = useRef(pos);
  posRef.current = pos;

  const activeIndex = ((pos % count) + count) % count;

  useEffect(() => {
    if (animate) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [animate]);

  const step = useCallback(
    (direction) => {
      if (!animate) return;
      setDrag(0);
      setPos((current) => current + direction);
    },
    [animate]
  );

  const onTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (posRef.current >= count * 2) {
      setAnimate(false);
      setPos((current) => current - count);
    } else if (posRef.current < count) {
      setAnimate(false);
      setPos((current) => current + count);
    }
  };

  const onTouchStart = (event) => {
    const point = event.touches[0];
    touch.current = { active: true, startX: point.clientX, startY: point.clientY, locked: null };
    dragRef.current = 0;
    setAnimate(false);
  };

  const onTouchMove = (event) => {
    if (!touch.current.active) return;
    const point = event.touches[0];
    const dx = point.clientX - touch.current.startX;
    const dy = point.clientY - touch.current.startY;
    if (touch.current.locked === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      touch.current.locked = Math.abs(dx) > Math.abs(dy);
    }
    if (!touch.current.locked) return;
    dragRef.current = dx;
    setDrag(dx);
  };

  const finishTouch = () => {
    if (!touch.current.active) return;
    touch.current.active = false;
    const dx = dragRef.current;
    dragRef.current = 0;
    setDrag(0);
    setAnimate(true);
    if (dx <= -44) step(1);
    else if (dx >= 44) step(-1);
  };

  return (
    <div className="aw-plan-carousel">
      <div
        className="aw-plan-track"
        style={{
          transform: `translate3d(calc(${-pos * 100}% + ${drag}px), 0, 0)`,
          transition: animate ? "transform 0.55s var(--aw-ease)" : "none",
        }}
        onTransitionEnd={onTransitionEnd}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={finishTouch}
        onTouchCancel={finishTouch}
      >
        {slides.map((plan, index) => (
          <div className="aw-plan-slide" key={`${plan.id}-${index}`}>
            <PlanCard plan={plan} index={plans.indexOf(plan)} t={t} format={format} />
          </div>
        ))}
      </div>

      <div className="aw-plan-nav">
        <button type="button" onClick={() => step(-1)} aria-label={t.aqua.projects.prev}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="aw-plan-dots" aria-hidden="true">
          {plans.map((plan, index) => (
            <span key={plan.id} data-active={index === activeIndex} />
          ))}
        </div>
        <button type="button" onClick={() => step(1)} aria-label={t.aqua.projects.next}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function Packages() {
  const { t, format } = usePreferences();
  const plans = localizePackages(t);

  return (
    <section id="packages" aria-labelledby="packages-title" className="aw-pricing">
      <div className="aw-container">
        <Reveal>
          <div className="aw-pricing-head">
            <span className="aw-kicker">{t.packages.kicker}</span>
            <h2 id="packages-title" className="aw-section-title">
              {t.packages.titleLead} <em className="aw-italic">{t.packages.titleAccent}</em>
              {t.packages.titleTail}
            </h2>
            <p className="aw-section-desc">{t.packages.description}</p>
            <p className="aw-pricing-note">{t.packages.subscription}</p>
          </div>
        </Reveal>

        <PlanCarousel plans={plans} t={t} format={format} />

        <div className="aw-pricing-panels">
          <Reveal delay={180}>
            <div className="aw-panel">
              <div className="aw-panel-copy">
                <p className="aw-panel-note">{t.packages.note}</p>
              </div>
              <a
                href={site.orderTelegram}
                target="_blank"
                rel="noopener noreferrer"
                className="aw-btn aw-btn-aqua"
              >
                <Telegram className="h-4 w-4" />
                {t.packages.askTelegram}
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="aw-panel">
              <div className="aw-panel-copy">
                <h3>{t.packages.notSureTitle}</h3>
                <p>{t.packages.notSureText}</p>
              </div>
              <a href="#contact" className="aw-btn aw-btn-primary">
                {t.common.discuss}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="aw-panel">
              <div className="aw-panel-copy">
                <span className="aw-panel-kicker">{t.packages.internationalKicker}</span>
                <h3>{t.packages.internationalTitle}</h3>
                <p>{t.packages.internationalText}</p>
              </div>
              <div className="aw-panel-tags">
                {t.packages.markets.map((market) => (
                  <span key={market}>{market}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
