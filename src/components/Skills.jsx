import { technologies } from "../config/site";
import { usePreferences } from "../context/usePreferences";
import useReveal from "../hooks/useReveal";
import useTilt from "../hooks/useTilt";
import { TechIcon } from "./icons";
import Reveal from "./Reveal";

function SkillCard({ name, index }) {
  const tilt = useTilt(7);
  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMove}
      onMouseLeave={tilt.onLeave}
      className="aw-skill-card aw-glass"
      style={{ "--d": `${index * 70}ms` }}
    >
      <span className="aw-skill-icon">
        <TechIcon name={name} className="h-6 w-6" />
      </span>
      <strong>{name}</strong>
    </div>
  );
}

export default function Skills() {
  const { t } = usePreferences();
  const reveal = useReveal();

  return (
    <section id="skills" className="aw-section aw-skills">
      <div className="aw-container">
        <div className="aw-section-head">
          <span className="aw-kicker">{t.aqua.skills.kicker}</span>
          <h2 className="aw-section-title">
            {t.aqua.skills.title} <em className="aw-italic">{t.aqua.skills.accent}</em>
          </h2>
          <p className="aw-section-desc">{t.aqua.skills.description}</p>
        </div>

        <div ref={reveal.ref} className={`aw-skill-grid ${reveal.visible ? "aw-in" : ""}`}>
          {technologies.map((tech, index) => (
            <SkillCard key={tech} name={tech} index={index} />
          ))}
        </div>

        <Reveal delay={160}>
          <div className="aw-skill-extra">
            {t.personal.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
