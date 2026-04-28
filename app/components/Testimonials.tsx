"use client";
import { useState } from "react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: "megan",
    name: "Megan L.",
    role: "Mother of 2",
    initials: "ML",
    avatarBg: "#dce8d7",
    rating: 5,
    text: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
  },
  {
    id: "tina",
    name: "Tina B.",
    role: "Health-conscious mom",
    initials: "TB",
    avatarBg: "#dce4e8",
    rating: 5,
    text: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
  },
  {
    id: "lila",
    name: "Lila M.",
    role: "Parent & nutritionist",
    initials: "LM",
    avatarBg: "#e8dce4",
    rating: 5,
    text: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.container}>
        <div className={styles.badge}>Real Results</div>
        <h2 className={styles.heading}>
          Real Mothers<br />Real Results
        </h2>
        <p className={styles.subheading}>
          Join thousands of satisfied parents who trust Olive to help them make
          healthier choices for their families.
        </p>

        {/* Stars row */}
        <div className={styles.starsRow} id="reviews-stars">
          <div className={styles.stars}>
            {"★★★★★"}
          </div>
          <span className={styles.reviewCount}>3,147+ reviews</span>
        </div>

        {/* Testimonial cards */}
        <div className={styles.cardsGrid}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`${styles.card} ${active === i ? styles.cardActive : ""}`}
              id={`testimonial-${t.id}`}
              onClick={() => setActive(i)}
            >
              <div className={styles.cardTop}>
                <div className={styles.avatar} style={{ background: t.avatarBg }}>
                  {t.initials}
                </div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
                <div className={styles.cardStars}>
                  {"★".repeat(t.rating)}
                </div>
              </div>
              <blockquote className={styles.quote}>"{t.text}"</blockquote>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${active === i ? styles.dotActive : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <a
          href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
          className={styles.readAll}
          id="read-all-reviews"
          target="_blank"
          rel="noopener noreferrer"
        >
          read all 3,147+ reviews →
        </a>
      </div>
    </section>
  );
}
