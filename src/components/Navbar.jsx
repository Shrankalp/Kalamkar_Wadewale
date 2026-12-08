import { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { PHONE_TEL } from '../data/siteContent';

export default function Navbar({ copy, lang, onToggleLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <a href="#top" className="brand-link">
            <img
              src="/images/logo.webp"
              alt={copy.brand}
              className="brand-logo"
            />
            <div className="brand-text-wrap">
              <span className="brand-name">{copy.brand}</span>
              <span className="brand-sub">{copy.brandSub}</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#menu">{copy.nav.menu}</a>
            <a href="#story">{copy.nav.story}</a>
            <a href="#hours">{copy.nav.hours}</a>
            <a href="#visit">{copy.nav.visit}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={onToggleLang}
              aria-label="Toggle Language"
            >
              <Globe size={15} />
              <span>{lang === 'mr' ? 'EN' : 'मराठी'}</span>
            </button>

            <a href={PHONE_TEL} className="btn btn-primary nav-call-btn">
              <Phone size={15} />
              <span>{copy.nav.callNow}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
          aria-label="Mobile Navigation"
        >
          <a href="#menu" onClick={handleNavClick}>
            {copy.nav.menu}
          </a>
          <a href="#story" onClick={handleNavClick}>
            {copy.nav.story}
          </a>
          <a href="#hours" onClick={handleNavClick}>
            {copy.nav.hours}
          </a>
          <a href="#visit" onClick={handleNavClick}>
            {copy.nav.visit}
          </a>
          <a
            href={PHONE_TEL}
            className="btn btn-primary"
            onClick={handleNavClick}
          >
            <Phone size={16} />
            <span>{copy.nav.callNow} — 097677 26177</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
