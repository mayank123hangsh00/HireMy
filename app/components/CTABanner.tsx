"use client";
import styles from "./CTABanner.module.css";

const benefits = [
  "Effortless food scanning",
  "Peace of mind for parents",
  "Healthy product recommendations",
];

export default function CTABanner() {
  return (
    <section className={styles.section} id="cta-banner">
      <div className={styles.container}>
        <div className={styles.inner}>
          {/* Background decoration */}
          <div className={styles.bgOrb1} />
          <div className={styles.bgOrb2} />

          <div className={styles.content}>
            <div className={styles.badge}>Get Started Today</div>
            <h2 className={styles.heading}>
              Keep your family safe<br />with Olive
            </h2>

            <ul className={styles.benefits}>
              {benefits.map((b, i) => (
                <li key={i} className={styles.benefit}>
                  <span className={styles.benefitCheck}>✓</span>
                  {b}
                </li>
              ))}
            </ul>

            <div className={styles.ctaGroup}>
              <a
                href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
                className={styles.ctaBtn}
                id="cta-banner-ios"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M15.6 10.62c-.01-1.64.72-2.88 2.18-3.78-.82-1.18-2.04-1.84-3.64-1.95-1.51-.11-3.17.9-3.76.9-.62 0-2.08-.86-3.26-.84C5.17 5.01 3.33 6.39 2.41 8.41c-1.91 3.96-.49 9.8 1.36 13c.91 1.58 2 3.31 3.42 3.26 1.38-.06 1.89-.88 3.56-.88 1.66 0 2.12.88 3.57.86 1.48-.02 2.41-1.57 3.29-3.16 1.04-1.8 1.48-3.56 1.5-3.65-.03-.01-2.86-1.1-2.88-3.88h.04zM12.84 3.44c.76-.91 1.27-2.18 1.14-3.44-1.09.05-2.42.72-3.2 1.64-.7.81-1.32 2.11-1.16 3.35 1.22.09 2.47-.61 3.22-1.55z" fill="currentColor"/>
                </svg>
                Download for iOS
              </a>
              <div className={styles.appStoreRating}>
                <div className={styles.ratingStars}>★★★★★</div>
                <div className={styles.ratingText}>4.9 on App Store</div>
              </div>
            </div>
          </div>

          {/* Floating phone visual */}
          <div className={styles.phoneVisual} aria-hidden="true">
            <div className={styles.miniPhone}>
              <div className={styles.miniSpeaker} />
              <div className={styles.miniScreen}>
                <div className={styles.miniScanLine} />
                <div className={styles.miniProduct}>
                  <span>🥦</span>
                  <div className={styles.miniScore}>
                    <span className={styles.miniScoreNum}>92</span>
                    <span className={styles.miniScoreLabel}>/100</span>
                  </div>
                </div>
                <div className={styles.miniApproved}>
                  ✓ Approved for family
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
