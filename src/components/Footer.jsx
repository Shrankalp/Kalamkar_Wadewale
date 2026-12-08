const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ copy }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/images/logo.webp" alt={copy.brand} />
          <div>
            <div className="footer-title">{copy.brand}</div>
            <div className="footer-meta">{copy.tagline}</div>
          </div>
        </div>

        <div className="footer-meta">
          © {CURRENT_YEAR} {copy.footer.rights} • {copy.footer.family}
        </div>
      </div>
    </footer>
  );
}
