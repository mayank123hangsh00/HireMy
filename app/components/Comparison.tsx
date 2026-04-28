"use client";
import styles from "./Comparison.module.css";

const rows: { feature: string; olive: boolean | "partial"; others: boolean | "partial" }[] = [
  { feature: "Holistic Health Scoring (out of 100)", olive: true, others: false },
  { feature: "Expert-Backed Recommendations", olive: true, others: false },
  { feature: "Harmful Additive Flagging", olive: true, others: "partial" },
  { feature: "Seed Oil Detection", olive: true, others: false },
  { feature: "Independent Lab Testing Data", olive: true, others: false },
  { feature: "10,000+ Healthy Restaurants", olive: true, others: false },
  { feature: "No Brand Deals or Affiliate Bias", olive: true, others: false },
  { feature: "1M+ Product Database", olive: true, others: "partial" },
  { feature: "Personalized Family Profiles", olive: true, others: false },
  { feature: "Real-time Ingredient Updates", olive: true, others: "partial" },
];

function CheckIcon({ value }: { value: boolean | "partial" }) {
  if (value === true)
    return (
      <span className={styles.checkYes}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="9" fill="#2d4a1e" />
          <path d="M5 9.5l3 3 5-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    );
  if (value === "partial")
    return (
      <span className={styles.checkPartial}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="9" fill="#f59e0b" opacity="0.2" />
          <path d="M5 9h8" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </span>
    );
  return (
    <span className={styles.checkNo}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="9" fill="#ef4444" opacity="0.1" />
        <path d="M6 6l6 6M12 6l-6 6" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </span>
  );
}

export default function Comparison() {
  return (
    <section className={styles.section} id="comparison">
      <div className={styles.container}>
        <div className={styles.badge}>Comparison</div>
        <h2 className={styles.heading}>
          Olive Food Scanner App<br />vs. The Rest
        </h2>
        <p className={styles.subheading}>
          See why thousands of families choose Olive over other food scanners
        </p>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.thFeature}>Feature</th>
                <th className={styles.thOlive}>
                  <div className={styles.oliveHeader}>
                    <div className={styles.oliveLogo}>
                      <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                        <ellipse cx="10" cy="12" rx="9.5" ry="11.5" fill="#2d4a1e"/>
                        <ellipse cx="10" cy="7.5" rx="4.5" ry="5.5" fill="#5a9e3a"/>
                        <ellipse cx="6.5" cy="6" rx="2.5" ry="3" fill="#7bc856"/>
                      </svg>
                    </div>
                    <span>Olive</span>
                    <div className={styles.bestBadge}>Best</div>
                  </div>
                </th>
                <th className={styles.thOthers}>Other Apps</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                  <td className={styles.tdFeature}>{row.feature}</td>
                  <td className={styles.tdOlive}>
                    <CheckIcon value={row.olive} />
                  </td>
                  <td className={styles.tdOthers}>
                    <CheckIcon value={row.others} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.cta}>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.ctaBtn}
            id="comparison-cta"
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
