import { Sparkles } from 'lucide-react';

export default function StoryGallery({ copy }) {
  return (
    <section id="story" className="section story-section">
      <div className="container story-grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} />
            {copy.story.eyebrow}
          </span>
          <h2 className="section-title">{copy.story.title}</h2>
          <p className="section-subtitle">{copy.story.description}</p>

          <div className="story-highlights">
            {copy.story.highlights.map((item) => (
              <div key={item.label} className="highlight-box">
                <div className="highlight-label">{item.label}</div>
                <div className="highlight-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-stack">
          <figure className="gallery-card" style={{ margin: 0 }}>
            <img
              src="/images/shopfront.webp"
              alt={copy.story.shopCaption}
              loading="lazy"
            />
            <figcaption className="gallery-caption">
              {copy.story.shopCaption}
            </figcaption>
          </figure>

          <figure className="gallery-card" style={{ margin: 0 }}>
            <img
              src="/images/inauguration.webp"
              alt={copy.story.bannerCaption}
              loading="lazy"
            />
            <figcaption className="gallery-caption">
              {copy.story.bannerCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
