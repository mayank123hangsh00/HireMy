"use client";
import styles from "./Footer.module.css";

const footerLinks = {
  tools: [
    { label: "Explore Foods", href: "#" },
    { label: "Allergy Scanner App", href: "#" },
    { label: "Gluten Free Scanner", href: "#" },
    { label: "Dairy Free App", href: "#" },
    { label: "Food Ingredient Checker", href: "#" },
  ],
  about: [
    { label: "Blog", href: "#" },
    { label: "Email us", href: "mailto:hello@oliveapp.com" },
    { label: "Contact us", href: "#" },
  ],
  legal: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
    { label: "Medical Consent", href: "#" },
    { label: "Sign in", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Top row */}
        <div className={styles.topRow}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="/" className={styles.logo} id="footer-logo">
              <div className={styles.logoIcon}>
                <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
                  <ellipse cx="16" cy="18" rx="15" ry="17" fill="#2d4a1e"/>
                  <ellipse cx="16" cy="11" rx="7" ry="9" fill="#5a9e3a"/>
                  <ellipse cx="11" cy="9" rx="3.5" ry="4.5" fill="#7bc856"/>
                  <circle cx="21" cy="8" r="3" fill="#7bc856"/>
                </svg>
              </div>
              <span className={styles.logoText}>live</span>
            </a>
            <p className={styles.brandTagline}>
              Your family's nutrition ally and powerful food scanner app.
            </p>

            {/* Newsletter */}
            <div className={styles.newsletter} id="footer-newsletter">
              <p className={styles.newsletterLabel}>
                Get the latest lab testing data sent directly to your inbox.
              </p>
              <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={styles.emailInput}
                  id="newsletter-email"
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className={styles.subscribeBtn} id="newsletter-submit">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Links */}
          <div className={styles.linksGrid}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Explore More Olive Tools</h4>
              <ul className={styles.linkList}>
                {footerLinks.tools.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={styles.link}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>About</h4>
              <ul className={styles.linkList}>
                {footerLinks.about.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={styles.link}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>© 2026 Olive Inc.</p>
          <div className={styles.legalLinks}>
            {footerLinks.legal.map((l, i) => (
              <span key={l.label} className={styles.legalItem}>
                {i > 0 && <span className={styles.legalDot}>·</span>}
                <a href={l.href} className={styles.legalLink}>{l.label}</a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
