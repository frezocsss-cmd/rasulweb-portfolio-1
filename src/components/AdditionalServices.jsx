import { useEffect, useRef } from "react";
import { usePreferences } from "../context/usePreferences";
import { localizeAdditionalServices } from "../utils/localize";
import { ArrowRight, ServiceIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function AdditionalServices() {
  const { t } = usePreferences();
  const additionalServices = localizeAdditionalServices(t);
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const cards = Array.from(grid.querySelectorAll(".aw-add-card"));
    let raf = 0;

    const paint = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const compact = window.matchMedia("(max-width: 640px)").matches;
      const shift = compact ? 32 : 78;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = (center - vh / 2) / (vh / 2 + rect.height / 2);
        const away = clamp(Math.abs(distance), 0, 1);
        const direction = index % 2 === 0 ? 1 : -1;
        const x = direction * away * shift;
        const rotate = direction * away * (compact ? 1.2 : 2.4);
        card.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) rotate(${rotate.toFixed(2)}deg) scale(${(1 - away * 0.06).toFixed(3)})`;
        card.style.opacity = (1 - away * 0.45).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.opacity = "";
      });
    };
  }, [additionalServices.length]);

  return (
    <section
      id="additional-services"
      aria-labelledby="additional-services-title"
      className="aw-additional relative z-10 px-4 py-20 sm:px-6 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            index="04"
            kicker={t.additional.kicker}
            title={
              <>
                <span id="additional-services-title">{t.additional.titleLead}</span>
              </>
            }
            description={t.additional.description}
          />
        </Reveal>

        <div ref={gridRef} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {additionalServices.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 80} className="h-full">
              <article className="aw-add-card group card-surface flex h-full flex-col rounded-2xl p-5 transition-colors duration-500 hover:border-champagne/50 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline bg-cream-2/60 text-espresso transition-colors duration-500 group-hover:border-champagne/60 group-hover:text-champagne">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <div className="text-right">
                    <span className="block text-lg font-extrabold tracking-tight text-espresso">{service.price}</span>
                    <span className="block text-[10px] font-medium text-mocha">{service.priceNote}</span>
                  </div>
                </div>

                <h3 className="mt-5 text-base font-bold leading-snug tracking-tight text-espresso">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mocha">{service.description}</p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-[11px] font-semibold uppercase tracking-[0.16em] text-mocha transition-colors duration-300 hover:text-champagne"
                >
                  {t.common.discuss}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-6 text-center text-xs leading-relaxed text-mocha">{t.additional.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
