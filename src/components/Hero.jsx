import { Clock, Flame, MapPin, MessageCircle } from 'lucide-react';
import { MAPS_URL, WHATSAPP_URL } from '../data/siteContent';

export default function Hero({ copy }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <Flame size={16} />
            <span>{copy.hero.badge}</span>
          </div>

          <h1 className="hero-title">
            {copy.hero.headingTop}
            <span className="hero-highlight">{copy.hero.headingHighlight}</span>
          </h1>

          <p className="hero-desc">{copy.hero.description}</p>

          <div className="hero-actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={18} />
              <span>{copy.hero.ctaOrder}</span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
            >
              <MapPin size={18} />
              <span>{copy.hero.ctaDirections}</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-card">
              <Clock size={22} className="hero-stat-icon" />
              <div>
                <div className="hero-stat-label">{copy.hero.openLabel}</div>
                <div className="hero-stat-val">{copy.hero.openHours}</div>
              </div>
            </div>

            <div className="hero-stat-card">
              <MapPin size={22} className="hero-stat-icon" />
              <div>
                <div className="hero-stat-label">Sane Chowk, Chikhali</div>
                <div className="hero-stat-val">Pimpri-Chinchwad</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-frame">
            <img src="/images/logo.webp" alt={copy.brand} />
          </div>
          <div className="hero-floating-tag">{copy.hero.priceHighlight}</div>
        </div>
      </div>
    </section>
  );
}
