import { usePreferences } from "../context/usePreferences";

export default function TechMarquee() {
  const { t } = usePreferences();
  const items = [...t.aqua.marquee, ...t.aqua.marquee];

  return (
    <section aria-label={t.marquee.aria} className="aw-marquee">
      <div className="aw-marquee-track">
        {items.map((item, index) => (
          <span className="aw-marquee-item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
