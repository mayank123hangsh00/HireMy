"use client";
import { useState } from "react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    id: "faq-1",
    q: "How does Olive's food scanner work?",
    a: "Olive uses your phone's camera to scan product barcodes. Once scanned, our app instantly checks the product against our database of 1M+ items and analyzes every ingredient using our proprietary scoring system developed by registered holistic health experts.",
  },
  {
    id: "faq-2",
    q: "What harmful ingredients does Olive detect?",
    a: "Olive detects a wide range of potentially harmful ingredients including seed oils (like canola, soybean, and sunflower), artificial additives, preservatives, artificial sweeteners, high-fructose corn syrup, artificial colors, and more — all flagged based on current nutritional science.",
  },
  {
    id: "faq-3",
    q: "Is Olive only available on iOS?",
    a: "Currently, Olive is available on iOS devices via the App Store. We're actively working on an Android version and will announce it when it's ready. Sign up for our newsletter to stay updated!",
  },
  {
    id: "faq-4",
    q: "How is Olive different from other food scanner apps?",
    a: "Unlike other apps that rely on user-generated data or are monetized through brand deals, Olive is 100% independent. We never accept money from food companies. Our scoring system was designed by nutrition experts and includes independent lab-testing data not available anywhere else.",
  },
  {
    id: "faq-5",
    q: "Can I cancel my subscription anytime?",
    a: "Yes, absolutely. You can cancel your Olive subscription at any time from your Apple account settings. There are no cancellation fees and you'll keep access until the end of your billing period.",
  },
  {
    id: "faq-6",
    q: "Is Olive suitable for people with food allergies?",
    a: "Yes! Olive is excellent for allergy management. It clearly highlights common allergens and lets you set custom ingredient alerts for your specific needs. Our Allergy Scanner feature helps you avoid dangerous ingredients at a glance.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        <div className={styles.badge}>FAQ</div>
        <h2 className={styles.heading}>
          Frequently Asked Questions<br />by Parents
        </h2>
        <p className={styles.subheading}>
          Everything you need to know about Olive. Still have questions? <a href="mailto:hello@oliveapp.com" className={styles.emailLink}>Email us</a>.
        </p>

        <div className={styles.faqList} id="faq-list">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`${styles.faqItem} ${open === faq.id ? styles.faqItemOpen : ""}`}
              id={faq.id}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => setOpen(open === faq.id ? null : faq.id)}
                aria-expanded={open === faq.id}
              >
                <span>{faq.q}</span>
                <span className={`${styles.faqIcon} ${open === faq.id ? styles.faqIconOpen : ""}`}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
              {open === faq.id && (
                <div className={styles.faqAnswer}>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.ctaBtn}
            id="faq-cta"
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
