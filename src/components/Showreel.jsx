import { FaPlay } from "react-icons/fa6";
import { usePreferences } from "../context/usePreferences";
import useReveal from "../hooks/useReveal";

/** Visual showreel placeholder — no video asset exists in the project yet. */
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
          <div className="aw-reel-frame">
            <span className="aw-reel-orb one" aria-hidden="true" />
            <span className="aw-reel-orb two" aria-hidden="true" />
            <div className="aw-reel-center">
              <span className="aw-reel-glyph" aria-hidden="true">
                <FaPlay />
              </span>
              <h3>
                {t.aqua.showreel.title} <em>{t.aqua.showreel.accent}</em>
              </h3>
              <p>{t.aqua.showreel.description}</p>
              <span className="aw-reel-note"><i aria-hidden="true" />{t.aqua.showreel.note}</span>
              <a href="#projects" className="aw-btn aw-btn-primary">
                {t.aqua.showreel.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
