import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  POPULAR_TIMES,
  WHATSAPP_URL,
} from '../data/siteContent';

function getCurrentStoreStatus() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  return {
    todayIdx: now.getDay(),
    openNow: mins >= 8 * 60 + 30 && mins <= 21 * 60 + 30,
  };
}

export default function HoursAndLocation({ copy }) {
  const [{ todayIdx, openNow }] = useState(getCurrentStoreStatus);

  return (
    <section id="hours" className="section">
      <div className="container info-grid">
        <div className="info-card">
          <span className="eyebrow">
            <Clock size={14} />
            {copy.hours.eyebrow}
          </span>
          <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
            {copy.hours.title}
          </h2>

          <div className={`status-pill ${openNow ? 'open' : 'closed'}`}>
            <span className="status-dot" />
            <span>{openNow ? copy.hours.liveOpen : copy.hours.liveClosed}</span>
            <span>• {copy.hours.scheduleTitle}</span>
          </div>

          <ul className="hours-list">
            {copy.hours.days.map((day, index) => (
              <li key={day} className={index === todayIdx ? 'today' : ''}>
                <span>{day}</span>
                <span>{copy.hours.timeRange}</span>
              </li>
            ))}
          </ul>

          <div className="popular-box">
            <div className="popular-head">
              <h4>{copy.hours.popularTitle}</h4>
              <span className="peak-badge">{copy.hours.peakTag}</span>
            </div>
            <p className="popular-desc">{copy.hours.popularDesc}</p>

            <div className="chart-bars" role="img" aria-label={copy.hours.popularTitle}>
              {POPULAR_TIMES.map((slot, i) => (
                <div key={slot.hour} className="bar-col">
                  <div
                    className={`bar-fill ${slot.peak ? 'peak' : ''}`}
                    style={{ height: `${slot.level}%` }}
                    title={`${slot.hour}: ${slot.level}%`}
                  />
                  <span className="bar-label">
                    {i % 3 === 0 ? slot.hour.replace(' ', '') : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="visit" className="info-card">
          <span className="eyebrow">
            <MapPin size={14} />
            {copy.visit.eyebrow}
          </span>
          <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
            {copy.visit.title}
          </h2>

          <div className="address-box">
            <p className="address-marathi">{copy.visit.addressMarathi}</p>
            <p className="address-full">{copy.visit.addressFull}</p>
          </div>

          <div className="phone-box">
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {copy.visit.phoneLabel}
              </div>
              <a href={PHONE_TEL} className="phone-number">
                {PHONE_DISPLAY}
              </a>
            </div>
            <a href={PHONE_TEL} className="btn btn-primary">
              <Phone size={16} />
              <span>{copy.nav.callNow}</span>
            </a>
          </div>

          <div className="map-embed-wrap">
            <iframe
              title="Kalamkar Wadevale Location Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Kalamkar%20Wadevale%20Sane%20Chowk%20Chikhali%20Pimpri-Chinchwad%20411062&t=&z=16&ie=UTF8&iwloc=&output=embed"
            />
          </div>

          <div className="visit-actions">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-yellow"
            >
              <Navigation size={16} />
              <span>{copy.visit.directionsBtn}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              <MessageCircle size={16} />
              <span>{copy.visit.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
