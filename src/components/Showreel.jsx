import { usePreferences } from "../context/usePreferences";
import useReveal from "../hooks/useReveal";

const SHOWREEL_EMBED =
  "https://www.youtube.com/embed/wvN32IMIaHc?autoplay=1&mute=1&loop=1&playlist=wvN32IMIaHc&controls=0&modestbranding=1&rel=0&playsinline=1";

export default function Showreel() {
  const { t } = usePreferences();
  const reveal = useReveal(0.08);

  return (
    <section id="showreel" className="aw-section aw-showreel">
      <div className="aw-container">
        <div className="aw-section-head">
          <span className="aw-kicker">{t.aqua.showreel.kicker}</span>
          <h2 className="aw-section-title">
            {t.aqua.showreel.title} <em className="aw-italic">{t.aqua.showreel.accent}</em>
          </h2>
          <p className="aw-section-desc">{t.aqua.showreel.description}</p>
        </div>

        <div ref={reveal.ref} className={reveal.visible ? "aw-reveal aw-in" : "aw-reveal"}>
          <div className="aw-reel-frame aw-reel-video">
            <iframe
              className="aw-reel-iframe"
              src={SHOWREEL_EMBED}
              title={`${t.aqua.showreel.title} ${t.aqua.showreel.accent}`}
              tabIndex={-1}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
