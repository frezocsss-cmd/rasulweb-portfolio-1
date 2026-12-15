import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { hostOf, previewUrl } from "../config/projects";
import { usePreferences } from "../context/usePreferences";
import { localizeProjects } from "../utils/localize";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import useReveal from "../hooks/useReveal";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const ProjectCard = memo(function ProjectCard({ project, alt, viewSite }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const retryTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(retryTimer.current), []);

  const onError = () => {
    if (attempt === 0) {
      retryTimer.current = window.setTimeout(() => setAttempt(1), 1400);
    } else {
      setFailed(true);
    }
  };

  const src = `${previewUrl(project.url)}${attempt ? `?retry=${attempt}` : ""}`;

  return (
    <article className="aw-project-card">
      <div className="aw-project-media">
        {!failed && (
          <img
            key={attempt}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            width="1400"
            height="875"
            className={loaded ? "aw-loaded" : ""}
            onLoad={() => setLoaded(true)}
            onError={onError}
          />
        )}
        {(!loaded || failed) && (
          <div className="aw-project-fallback" aria-hidden="true">
            <div>
              <div className="aw-fake-bar" />
              <div className="aw-fake-bar" />
            </div>
            <span className="aw-fake-brand">{project.name}</span>
            <div className="aw-fake-bar" style={{ width: "45%" }} />
          </div>
        )}
      </div>
      <div className="aw-project-body">
        <div className="aw-project-tags">
          <span>{project.category}</span>
          <span>{hostOf(project.url)}</span>
          <span>Web</span>
        </div>
        <h3 className="aw-project-name">{project.name}</h3>
        <p className="aw-project-desc">{project.description}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="aw-project-link"
        >
          {viewSite} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
});

export default function Projects() {
  const { t, format } = usePreferences();
  const items = useMemo(() => localizeProjects(t), [t]);
  const reveal = useReveal(0.05);
  const outerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const rangeRef = useRef(1);
  const maxTranslateRef = useRef(1);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const measure = () => {
      rangeRef.current = Math.max(outer.offsetHeight - window.innerHeight, 1);
      maxTranslateRef.current = Math.max(track.scrollWidth - window.innerWidth, 1);
    };
    const paint = () => {
      raf = 0;
      if (!window.matchMedia("(min-width: 1081px)").matches) {
        outer.style.setProperty("--gallery-x", "0px");
        outer.style.setProperty("--gallery-progress", "0");
        return;
      }
      const progress = clamp(-outer.getBoundingClientRect().top / rangeRef.current, 0, 1);
      outer.style.setProperty("--gallery-x", `${-progress * maxTranslateRef.current}px`);
      outer.style.setProperty("--gallery-progress", progress.toFixed(3));
      const index = Math.round(progress * (items.length - 1));
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    measure();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  const onMobileScroll = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const card = viewport.querySelector(".aw-project-card");
    if (!card) return;
    const index = clamp(Math.round(viewport.scrollLeft / (card.offsetWidth + 18)), 0, items.length - 1);
    if (index !== activeRef.current) {
      activeRef.current = index;
      setActive(index);
    }
  }, [items.length]);

  const goTo = useCallback(
    (direction) => {
      const next = clamp(active + direction, 0, items.length - 1);
      activeRef.current = next;
      setActive(next);
      const desktop = window.matchMedia("(min-width: 1081px)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (desktop && !reduced) {
        const outer = outerRef.current;
        if (!outer) return;
        const ratio = items.length > 1 ? next / (items.length - 1) : 0;
        const top = outer.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: top + ratio * rangeRef.current,
          behavior: "smooth",
        });
      } else {
        const viewport = viewportRef.current;
        const card = viewport?.querySelector(".aw-project-card");
        if (!viewport || !card) return;
        viewport.scrollTo({ left: next * (card.offsetWidth + 18), behavior: "smooth" });
      }
    },
    [active, items.length]
  );

  return (
    <section id="projects" className="aw-projects">
      <div
        ref={outerRef}
        className="aw-gallery-outer"
        style={{ "--gallery-extra": `${items.length * 46}vh`, "--gallery-progress": 0 }}
      >
        <div className="aw-gallery-sticky">
          <div className="aw-gallery-head">
            <div ref={reveal.ref} className={reveal.visible ? "aw-reveal aw-in" : "aw-reveal"}>
              <span className="aw-kicker">{t.projects.kicker}</span>
              <h2 className="aw-gallery-title">
                {t.projects.titleLead} <em className="aw-italic">{t.projects.titleAccent}</em>
              </h2>
            </div>
            <div className="aw-gallery-count" aria-hidden="true">
              <b>{String(active + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
            </div>
          </div>

          <div
            ref={viewportRef}
            className="aw-gallery-viewport"
            role="region"
            onScroll={onMobileScroll}
            aria-label={t.projects.titleAccent}
          >
            <div ref={trackRef} className="aw-gallery-track">
              {items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  alt={format(t.projects.previewAlt, { name: project.name, category: project.category })}
                  viewSite={t.common.viewSite}
                />
              ))}
            </div>
          </div>

          <div className="aw-gallery-foot">
            <div className="aw-gallery-progress" aria-hidden="true"><i /></div>
            <div className="aw-gallery-controls">
              <button type="button" onClick={() => goTo(-1)} disabled={active === 0} aria-label={t.aqua.projects.prev}>
                <ArrowLeft className="mx-auto h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                disabled={active === items.length - 1}
                aria-label={t.aqua.projects.next}
              >
                <ArrowRight className="mx-auto h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
