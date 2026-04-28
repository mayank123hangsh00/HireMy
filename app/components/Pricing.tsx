"use client";
import { useState } from "react";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className={styles.section} id="pricing">
      <div className={styles.container}>
        <div className={styles.badge}>Pricing</div>
        <h2 className={styles.heading}>
          Healthy Choices<br />Honest Pricing
        </h2>
        <p className={styles.subheading}>
          One simple plan, two ways to save. No hidden fees, no brand bias.
        </p>

        {/* Toggle */}
        <div className={styles.toggle} id="pricing-toggle">
          <button
            className={`${styles.toggleBtn} ${!annual ? styles.toggleBtnActive : ""}`}
            onClick={() => setAnnual(false)}
            id="toggle-monthly"
          >
            Monthly
          </button>
          <button
            className={`${styles.toggleBtn} ${annual ? styles.toggleBtnActive : ""}`}
            onClick={() => setAnnual(true)}
            id="toggle-yearly"
          >
            Yearly
            <span className={styles.saveBadge}>Save 60%</span>
          </button>
        </div>

        <div className={styles.cards}>
          {/* Monthly */}
          <div
            className={`${styles.card} ${!annual ? styles.cardActive : ""}`}
            id="pricing-monthly"
          >
            <div className={styles.cardHeader}>
              <span className={styles.planLabel}>Monthly</span>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                <span className={styles.amount}>9</span>
                <span className={styles.period}>/month</span>
              </div>
            </div>
            <ul className={styles.features}>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                Unlimited Scans
              </li>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                Unlimited Database Searches
              </li>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                Comprehensive Lab-Testing Data
              </li>
            </ul>
            <a
              href="https://signup.oliveapp.com/olive-onboarding/"
              className={`${styles.subscribeBtn} ${!annual ? styles.subscribeBtnActive : styles.subscribeBtnOutline}`}
              id="subscribe-monthly"
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe
            </a>
          </div>

          {/* Yearly */}
          <div
            className={`${styles.card} ${annual ? styles.cardActive : ""} ${styles.cardFeatured}`}
            id="pricing-yearly"
          >
            <div className={styles.popularBadge}>Most Popular</div>
            <div className={styles.cardHeader}>
              <span className={styles.planLabel}>Yearly</span>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                <span className={styles.amount}>54</span>
                <span className={styles.period}>/year</span>
              </div>
              <div className={styles.originalPrice}>$108/year</div>
            </div>
            <ul className={styles.features}>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                Everything in monthly plan
              </li>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                Get 7 months free
              </li>
              <li className={styles.feature}>
                <span className={styles.check}>✓</span>
                60% Savings
              </li>
            </ul>
            <a
              href="https://signup.oliveapp.com/olive-onboarding/"
              className={`${styles.subscribeBtn} ${styles.subscribeBtnActive}`}
              id="subscribe-yearly"
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe
            </a>
          </div>
        </div>

        {/* Independence note */}
        <div className={styles.independenceNote} id="independence-note">
          <div className={styles.indepIcon}>🔒</div>
          <div className={styles.indepContent}>
            <h3 className={styles.indepTitle}>100% Independent. Always.</h3>
            <p className={styles.indepText}>
              We never monetize through brand deals, affiliate links, or ads — so you can trust our recommendations
              are always aligned with our users.
            </p>
          </div>
        </div>

        <a
          href="https://signup.oliveapp.com/olive-onboarding/"
          className={styles.signUpLink}
          id="pricing-signup"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign up for Olive today →
        </a>
      </div>
    </section>
  );
}
