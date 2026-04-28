"use client";
import styles from "./Hero.module.css";

const avatars = [
  { initials: "MK", bg: "#e8d5b7" },
  { initials: "SR", bg: "#d4e8d7" },
  { initials: "JP", bg: "#d7d4e8" },
  { initials: "AB", bg: "#e8d4d7" },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.container}>
        {/* Trust badge */}
        <div className={styles.trustBadge} id="trust-badge">
          <div className={styles.avatarStack}>
            {avatars.map((a, i) => (
              <div
                key={i}
                className={styles.avatar}
                style={{ background: a.bg, zIndex: 4 - i }}
              >
                {a.initials}
              </div>
            ))}
          </div>
          <span className={styles.trustText}>Trusted by thousands of healthy families</span>
        </div>

        {/* Main heading */}
        <h1 className={styles.heading} id="hero-heading">
          The Safest Way to<br />
          Shop for Groceries
        </h1>

        {/* Subheading */}
        <p className={styles.subheading}>
          Use the Olive Food Scanner App to Instantly Eliminate<br />
          Harmful Ingredients from Your Family's Diet and Get<br />
          Expert-Backed Food Insights
        </p>

        {/* CTA buttons */}
        <div className={styles.ctaGroup} id="hero-ctas">
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.ctaPrimary}
            id="cta-download-ios"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M14.04 9.56c-.01-1.48.65-2.59 1.96-3.4-0.74-1.06-1.84-1.65-3.28-1.75-1.36-.1-2.85.8-3.38.8-.56 0-1.87-.77-2.93-.75C4.65 4.5 3 5.75 2.17 7.56c-1.72 3.56-.44 8.82 1.22 11.7.82 1.42 1.8 2.98 3.08 2.93 1.24-.05 1.7-.79 3.2-.79 1.49 0 1.91.79 3.21.77 1.33-.02 2.17-1.41 2.96-2.84.94-1.62 1.33-3.2 1.35-3.28-.03-.01-2.57-.99-2.59-3.5h.04zM11.56 3.1c.68-.82 1.14-1.96 1.02-3.1-.98.04-2.18.65-2.88 1.47-.63.73-1.19 1.9-1.04 3.01 1.09.08 2.22-.55 2.9-1.38z" fill="currentColor"/>
            </svg>
            Download for iOS
          </a>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.ctaSecondary}
            id="cta-community"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join the Olive Community →
          </a>
        </div>

        {/* Phone mockup */}
        <div className={styles.phoneMockupWrapper} id="hero-phone">
          {/* Background product cards */}
          <div className={styles.bgCards}>
            <div className={`${styles.bgCard} ${styles.bgCardLeft}`}>
              <div className={styles.bgCardImg} style={{ background: "linear-gradient(135deg, #f0ede8 0%, #e8e4dc 100%)" }}>
                <div className={styles.productIcon}>🥨</div>
              </div>
            </div>
            <div className={`${styles.bgCard} ${styles.bgCardRight}`}>
              <div className={styles.bgCardImg} style={{ background: "linear-gradient(135deg, #f0ede8 0%, #e8e4dc 100%)" }}>
                <div className={styles.productIcon}>🧃</div>
              </div>
            </div>
          </div>

          {/* Phone frame */}
          <div className={styles.phone}>
            <div className={styles.phoneSpeaker}></div>
            <div className={styles.phoneScreen}>
              {/* Product image area */}
              <div className={styles.screenProductArea}>
                <div className={styles.productCarouselDots}>
                  <span className={styles.dotActive}></span>
                  <span className={styles.dot}></span>
                  <span className={styles.dot}></span>
                </div>
                <div className={styles.screenProductImg}>
                  <span className={styles.productEmoji}>🫙</span>
                </div>
              </div>

              {/* Product info */}
              <div className={styles.screenContent}>
                <div className={styles.productHeader}>
                  <div className={styles.productThumb}>🫙</div>
                  <div className={styles.productInfo}>
                    <h4 className={styles.productName}>Fig and Olive Crackers, Fig and Olive</h4>
                    <p className={styles.productBrand}>Lesley Stowe</p>
                  </div>
                </div>

                {/* Score */}
                <div className={styles.scoreRow}>
                  <div className={styles.scoreChip}>
                    <span className={styles.scoreDot}></span>
                    <span className={styles.scoreNum}>46/100</span>
                  </div>
                  <span className={styles.scoreLabel}>Avoid</span>
                  <div className={styles.scoreActions}>
                    <button className={styles.iconBtn} aria-label="Save">♡</button>
                    <button className={styles.iconBtn} aria-label="Share">⤴</button>
                  </div>
                </div>

                {/* Oliver Says */}
                <div className={styles.oliverSays}>
                  <div className={styles.oliverHeader}>
                    <span className={styles.oliverIcon}>🫒</span>
                    <span className={styles.oliverTitle}>Oliver Says</span>
                  </div>
                  <p className={styles.oliverText}>
                    "This product's low score mainly comes from the processed sugars, like honey and brown sugar, which can impact your family's health when consumed frequently, especially for kids who are still developing..."
                  </p>
                </div>

                {/* Breakdown label */}
                <div className={styles.breakdownLabel}>Breakdown</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
