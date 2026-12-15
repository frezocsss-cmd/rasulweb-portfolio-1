import { useCallback, useEffect, useRef } from "react";
import { technologies } from "../config/site";
import { useOrder } from "../context/order";
import { usePreferences } from "../context/usePreferences";
import { ArrowUpRight } from "./icons";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function Laptop({ label }) {
  return (
    <div className="aw-laptop-stage">
      <div className="aw-orb aw-orb-1" data-parallax="0.06" />
      <div className="aw-orb aw-orb-2" data-parallax="-0.05" />
      <div className="aw-orb aw-orb-3" data-parallax="0.09" />
      <div className="aw-orb aw-orb-4" data-parallax="-0.08" />
      <div className="aw-laptop" data-laptop>
        <div className="aw-laptop-lid">
          <div className="aw-laptop-screen">
            <div className="aw-screen-bar">
              <i /><i /><i />
              <span>rasulweb.uz</span>
            </div>
            <div className="aw-screen-main">
              <small>PREMIUM WEB</small>
              <div className="aw-screen-brand">
                RASULWEB<span>.UZ</span>
              </div>
              <p>{label}</p>
              <div className="aw-screen-tags">
                <b>HTML</b><b>CSS</b><b>JS</b><b>React</b>
              </div>
            </div>
          </div>
        </div>
        <div className="aw-laptop-base" />
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { openOrder } = useOrder();
  const { t } = usePreferences();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      if (!window.matchMedia("(min-width: 1081px)").matches) {
        section.style.setProperty("--hero-p", "0");
        return;
      }
      const total = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-section.getBoundingClientRect().top / total, 0, 1);
      section.style.setProperty("--hero-p", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const orbs = Array.from(section.querySelectorAll("[data-parallax]"));
    const laptop = section.querySelector("[data-laptop]");
    const glow = section.querySelector(".aw-hero-glow");
    let raf = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      raf = 0;
      orbs.forEach((orb) => {
        const factor = Number(orb.dataset.parallax) * 260;
        orb.style.translate = `${x * factor}px ${y * factor}px`;
      });
      if (laptop) laptop.style.marginLeft = `${x * -18}px`;
      if (glow) glow.style.translate = `${x * 60}px ${y * 40}px`;
    };
    const onMove = (event) => {
      x = event.clientX / window.innerWidth - 0.5;
      y = event.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const open = useCallback(() => openOrder(), [openOrder]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="aw-hero"
      style={{ height: "calc(100vh + 85vh)" }}
    >
      <div className="aw-hero-pin">
        <div className="aw-container aw-hero-grid">
          <div className="aw-hero-copy">
            <span className="aw-kicker animate-rise" style={{ animationDelay: "60ms" }}>
              {t.aqua.hero.eyebrow}
            </span>
            <h1 className="aw-hero-title">
              <span className="aw-line animate-rise" style={{ animationDelay: "110ms" }}>
                {t.site.owner}
              </span>
              <span className="aw-line animate-rise" style={{ animationDelay: "200ms" }}>
                <em>{t.about.code.role}</em>
              </span>
            </h1>
            <p className="aw-hero-intro animate-rise" style={{ animationDelay: "300ms" }}>
              {t.aqua.hero.intro}
            </p>
            <div className="aw-hero-ctas animate-rise" style={{ animationDelay: "380ms" }}>
              <a href="#projects" className="aw-btn aw-btn-primary">
                {t.hero.viewProjects}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button type="button" className="aw-btn aw-btn-glass" onClick={open}>
                {t.hero.orderSite}
              </button>
            </div>
            <div className="aw-hero-stack animate-rise" style={{ animationDelay: "460ms" }}>
              <span className="aw-hero-stack-label">{t.aqua.hero.stack}</span>
              {technologies.map((tech) => (
                <span key={tech} className="aw-chip">{tech}</span>
              ))}
            </div>
          </div>

          <div className="aw-hero-glow" />
          <Laptop label={t.aqua.hero.laptop} />
        </div>
        <div className="aw-hero-scroll">
          <span className="aw-scroll-line" />
          {t.aqua.hero.scroll}
        </div>
      </div>
    </section>
  );
}
