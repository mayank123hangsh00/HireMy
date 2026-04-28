"use client";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: "01",
    title: "Scan & Detect",
    description:
      "When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.",
    icon: "📱",
    color: "#e8f5e4",
  },
  {
    number: "02",
    title: "Data Analysis & Validation",
    description:
      "After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.",
    icon: "🔬",
    color: "#e4eef8",
  },
  {
    number: "03",
    title: "Actionable Insights & Recommendations",
    description:
      "Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family.",
    icon: "💡",
    color: "#f8f4e4",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.badge}>How It Works</div>
        <h2 className={styles.heading}>
          Smart Scanning,<br />Safer Choices
        </h2>
        <p className={styles.subheading}>
          Three simple steps to transform how your family shops for food
        </p>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div className={styles.stepCard} key={i} id={`step-${i + 1}`}>
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepIconWrapper} style={{ background: step.color }}>
                <span className={styles.stepIcon}>{step.icon}</span>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>

        {/* Scrolling food ticker */}
        <div className={styles.ticker}>
          <div className={styles.tickerTrack}>
            {[...Array(4)].map((_, ri) =>
              ["Veggie Spaghetti Squash", "Chhole (Chickpea Curry)", "Lentil and Spinach Soup", "Stuffed Bell Peppers with Rice", "Mediterranean Quinoa Salad"].map((item, i) => (
                <span key={`${ri}-${i}`} className={styles.tickerItem}>
                  <span className={styles.tickerDot}>•</span>
                  {item}
                </span>
              ))
            )}
          </div>
        </div>

        <div className={styles.cta}>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.ctaBtn}
            id="howitworks-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M14.04 9.56c-.01-1.48.65-2.59 1.96-3.4-0.74-1.06-1.84-1.65-3.28-1.75-1.36-.1-2.85.8-3.38.8-.56 0-1.87-.77-2.93-.75C4.65 4.5 3 5.75 2.17 7.56c-1.72 3.56-.44 8.82 1.22 11.7.82 1.42 1.8 2.98 3.08 2.93 1.24-.05 1.7-.79 3.2-.79 1.49 0 1.91.79 3.21.77 1.33-.02 2.17-1.41 2.96-2.84.94-1.62 1.33-3.2 1.35-3.28-.03-.01-2.57-.99-2.59-3.5h.04zM11.56 3.1c.68-.82 1.14-1.96 1.02-3.1-.98.04-2.18.65-2.88 1.47-.63.73-1.19 1.9-1.04 3.01 1.09.08 2.22-.55 2.9-1.38z" fill="currentColor"/>
            </svg>
            Download for iOS
          </a>
        </div>
      </div>
    </section>
  );
}
