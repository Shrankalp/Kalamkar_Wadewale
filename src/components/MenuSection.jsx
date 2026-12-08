import { useState } from 'react';
import { Flame, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

export default function MenuSection({ copy, lang }) {
  const [counts, setCounts] = useState({});

  const updateCount = (id, delta) => {
    setCounts((prev) => {
      const nextVal = Math.max(0, (prev[id] || 0) + delta);
      if (nextVal === 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: nextVal };
    });
  };

  const selectedEntries = copy.menu.items
    .filter((item) => (counts[item.id] || 0) > 0)
    .map((item) => ({ ...item, qty: counts[item.id] }));

  const buildWhatsappHref = () => {
    const header =
      lang === 'mr'
        ? 'नमस्कार कळमकर वडेवाले! मला खालील ऑर्डर द्यायची आहे:'
        : 'Hello Kalamkar Wadevale! I would like to inquire/order:';
    const lines = selectedEntries.map((item) => `• ${item.name} × ${item.qty}`);
    const body = [header, ...lines].join('\n');
    return `https://wa.me/919767726177?text=${encodeURIComponent(body)}`;
  };

  return (
    <section id="menu" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Flame size={14} />
            {copy.menu.eyebrow}
          </span>
          <h2 className="section-title">{copy.menu.title}</h2>
          <p className="section-subtitle">{copy.menu.subtitle}</p>
        </div>

        <div className="menu-grid">
          {copy.menu.items.map((item) => {
            const qty = counts[item.id] || 0;
            return (
              <article key={item.id} className="menu-card">
                <div>
                  <div className="menu-card-top">
                    <div className="menu-emoji-badge" aria-hidden="true">
                      {item.emoji}
                    </div>
                    <div className="menu-price-pill">
                      <span className="menu-price-main">{item.price}</span>
                      <span className="menu-price-note">{item.priceNote}</span>
                    </div>
                  </div>

                  <span className="menu-badge">{item.badge}</span>
                  <h3 className="menu-title">{item.name}</h3>
                  <p className="menu-desc">{item.description}</p>
                </div>

                <div className="menu-card-footer">
                  <span className="spice-tag">
                    <Flame size={14} color={item.accent} />
                    {item.spice}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => updateCount(item.id, 1)}
                    >
                      + {copy.menu.addToTray}
                    </button>
                  ) : (
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => updateCount(item.id, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      <strong>{qty}</strong>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => updateCount(item.id, 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="order-tray">
          <div className="tray-info">
            <h3>
              <ShoppingBag
                size={18}
                style={{ verticalAlign: 'text-bottom', marginRight: '0.45rem' }}
              />
              {copy.tray.title}
            </h3>
            {selectedEntries.length === 0 ? (
              <p>{copy.tray.empty}</p>
            ) : (
              <div className="tray-chips">
                {selectedEntries.map((item) => (
                  <span key={item.id} className="tray-chip">
                    {item.name} × {item.qty}
                  </span>
                ))}
              </div>
            )}
          </div>

          {selectedEntries.length > 0 && (
            <div className="tray-actions">
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => setCounts({})}
              >
                <Trash2 size={16} />
                <span>{copy.tray.clear}</span>
              </button>
              <a
                href={buildWhatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-yellow"
              >
                <MessageCircle size={17} />
                <span>{copy.tray.sendWhatsapp}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
