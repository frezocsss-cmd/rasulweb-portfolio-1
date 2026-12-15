import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, site } from "../config/site";
import { useOrder } from "../context/order";
import { usePreferences } from "../context/usePreferences";
import { Moon, Sun } from "./icons";

const garlandOrnaments = [
  { p: "15%", t: "11px", h: "5px", s: "8px", kind: "ball" },
  { p: "28%", t: "14px", h: "4px", s: "6px", kind: "star" },
  { p: "42%", t: "11px", h: "6px", s: "7px", kind: "pearl" },
  { p: "50%", t: "6px", h: "4px", s: "9px", kind: "star" },
  { p: "58%", t: "11px", h: "6px", s: "7px", kind: "pearl" },
  { p: "72%", t: "14px", h: "4px", s: "6px", kind: "star" },
  { p: "85%", t: "11px", h: "5px", s: "8px", kind: "ball" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const pointer = useRef({ x: 0, y: 0 });
  const { openOrder } = useOrder();
  const { t, language, setLanguage, languages, theme, toggleTheme } = usePreferences();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const onMagneticMove = useCallback((event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    pointer.current.x = (event.clientX - rect.left - rect.width / 2) * 0.22;
    pointer.current.y = (event.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate(${pointer.current.x}px, ${pointer.current.y}px)`;
  }, []);

  const onMagneticLeave = useCallback((event) => {
    event.currentTarget.style.transform = "";
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const startOrder = useCallback(() => {
    setMenuOpen(false);
    openOrder();
  }, [openOrder]);

  return (
    <>
      <header className="aw-header" data-scrolled={scrolled}>
        <div className="aw-garland" aria-hidden="true">
          <svg className="aw-garland-line" viewBox="0 0 1200 24" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id="awGarlandLine" x1="0" x2="1">
                <stop offset="0" stopColor="#9fd3d8" stopOpacity="0" />
                <stop offset="0.18" stopColor="#9fd3d8" />
                <stop offset="0.5" stopColor="#eef9fa" />
                <stop offset="0.82" stopColor="#9fd3d8" />
                <stop offset="1" stopColor="#9fd3d8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 2 Q300 26 600 6 Q900 26 1200 2"
              fill="none"
              stroke="url(#awGarlandLine)"
              strokeWidth="1"
            />
          </svg>
          {garlandOrnaments.map((item, index) => (
            <span
              key={index}
              className={`aw-orn aw-orn--${item.kind}`}
              style={{ "--p": item.p, "--t": item.t, "--h": item.h, "--s": item.s }}
            />
          ))}
        </div>
        <div className="aw-nav aw-glass">
          <a href="#home" className="aw-logo" aria-label="rasulweb — home">
            <span className="aw-logo-mark">R</span>
            <span className="aw-logo-text">
              {site.brand}<span>{site.brandAccent}</span>
            </span>
          </a>

          <nav className="aw-nav-links" aria-label={t.site.navigation}>
            {navLinks.map((link) => (
              <a
                key={`${link.href}-${link.key}`}
                href={link.href}
                className="aw-nav-link"
                data-active={active === link.href}
              >
                {t.site.nav[link.key]}
              </a>
            ))}
          </nav>

          <div className="aw-nav-actions">
            <div className="aw-langs" role="group" aria-label={t.header.languageAria}>
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className="aw-lang"
                  data-active={language === item.code}
                  aria-pressed={language === item.code}
                  title={item.label}
                  onClick={() => setLanguage(item.code)}
                >
                  {item.short}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="aw-icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.header.themeToLight : t.header.themeToDark}
              title={theme === "dark" ? t.header.themeToLight : t.header.themeToDark}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              className="aw-btn aw-btn-primary"
              onMouseMove={onMagneticMove}
              onMouseLeave={onMagneticLeave}
              onClick={startOrder}
            >
              {t.header.order}
            </button>

            <button
              type="button"
              className="aw-burger"
              data-open={menuOpen}
              aria-expanded={menuOpen}
              aria-label={t.header.menuAria}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="aw-mobile-menu" data-open={menuOpen} aria-hidden={!menuOpen}>
        {navLinks.map((link) => (
          <a
            key={`m-${link.href}-${link.key}`}
            href={link.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            {t.site.nav[link.key]}
          </a>
        ))}
        <button type="button" className="aw-btn aw-btn-aqua" onClick={startOrder} tabIndex={menuOpen ? 0 : -1}>
          {t.header.order}
        </button>
      </div>
    </>
  );
}
