"use client";
import styles from "./Features.module.css";

const features = [
  {
    id: "clarity",
    title: "Achieve Nutritional Clarity",
    icon: "🎯",
    bullets: [
      "Olive breaks down every ingredient into clear, actionable information.",
      "Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.",
      "Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions.",
    ],
  },
  {
    id: "filtering",
    title: "Proactive Ingredient Filtering",
    icon: "🛡️",
    bullets: [
      "Olive flags harmful additives and controversial ingredients before they become mainstream concerns.",
      "Keeps you ahead of potential food safety concerns.",
      "Gives busy parents the confidence to make safer food choices every time.",
    ],
  },
  {
    id: "outcomes",
    title: "Real Health Outcomes for Your Family",
    icon: "❤️",
    bullets: [
      "Empowers parents to feel more in control of their family's health.",
      "Delivers personalized suggestions for healthier food choices.",
      "Promotes long-term well-being through informed, balanced decisions.",
    ],
  },
];

export default function Features() {
  return (
    <section className={styles.section} id="features-detail">
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div className={styles.textSide}>
            <div className={styles.badge}>Why Olive</div>
            <h2 className={styles.heading}>
              Everything You Need<br />
              for Healthier Shopping
            </h2>
            <p className={styles.subheading}>
              Olive is built by nutrition experts to give busy parents real tools,
              not just data. Here's what makes us different.
            </p>
          </div>
          <div className={styles.statsSide}>
            <div className={styles.stat}>
              <span className={styles.statNum}>200K+</span>
              <span className={styles.statLabel}>Active Families</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>1M+</span>
              <span className={styles.statLabel}>Products Scanned</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Healthy Restaurants</span>
            </div>
          </div>
        </div>

        <div className={styles.featureCards}>
          {features.map((f) => (
            <div className={styles.featureCard} key={f.id} id={`feature-${f.id}`}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <ul className={styles.featureList}>
                {f.bullets.map((b, i) => (
                  <li key={i} className={styles.featureItem}>
                    <span className={styles.checkIcon}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="7" fill="rgba(45,74,30,0.12)" />
                        <path d="M4 7l2.5 2.5L10 5" stroke="#2d4a1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
