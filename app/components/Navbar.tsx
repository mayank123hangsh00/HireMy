"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [foodOpen, setFoodOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeAll = () => {
    setSolutionsOpen(false);
    setBlogOpen(false);
    setFoodOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Logo */}
        <a href="/" className={styles.logo} id="navbar-logo">
          <div className={styles.logoIcon}>
            <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
              <ellipse cx="14" cy="16" rx="13" ry="15" fill="#2d4a1e" />
              <ellipse cx="14" cy="10" rx="6" ry="8" fill="#5a9e3a" />
              <ellipse cx="9" cy="8" rx="3" ry="4" fill="#7bc856" />
              <circle cx="19" cy="7" r="2.5" fill="#7bc856" />
            </svg>
          </div>
          <span className={styles.logoText}>live</span>
        </a>

        {/* Desktop Nav */}
        <div className={styles.navLinks}>
          {/* Solutions */}
          <div
            className={styles.navItem}
            onMouseEnter={() => { closeAll(); setSolutionsOpen(true); }}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button className={styles.navBtn} id="nav-solutions">
              Solutions
              <svg className={`${styles.chevron} ${solutionsOpen ? styles.chevronOpen : ""}`} width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {solutionsOpen && (
              <div className={styles.dropdown}>
                <a href="#features" className={styles.dropdownItem}>Food Scanner App</a>
                <a href="#features" className={styles.dropdownItem}>Allergy Scanner</a>
                <a href="#features" className={styles.dropdownItem}>Gluten Free Scanner</a>
                <a href="#features" className={styles.dropdownItem}>Ingredient Checker</a>
              </div>
            )}
          </div>

          <a href="#features" className={styles.navLink} id="nav-features">Features</a>
          <a href="#pricing" className={styles.navLink} id="nav-pricing">Pricing</a>

          {/* Blog */}
          <div
            className={styles.navItem}
            onMouseEnter={() => { closeAll(); setBlogOpen(true); }}
            onMouseLeave={() => setBlogOpen(false)}
          >
            <button className={styles.navBtn} id="nav-blog">
              Blog
              <svg className={`${styles.chevron} ${blogOpen ? styles.chevronOpen : ""}`} width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {blogOpen && (
              <div className={styles.dropdown}>
                <a href="#" className={styles.dropdownItem}>Nutrition Tips</a>
                <a href="#" className={styles.dropdownItem}>Family Health</a>
                <a href="#" className={styles.dropdownItem}>Food Science</a>
              </div>
            )}
          </div>

          <a href="#restaurants" className={styles.navLink} id="nav-restaurants">Restaurants</a>

          {/* Food */}
          <div
            className={styles.navItem}
            onMouseEnter={() => { closeAll(); setFoodOpen(true); }}
            onMouseLeave={() => setFoodOpen(false)}
          >
            <button className={styles.navBtn} id="nav-food">
              Food
              <svg className={`${styles.chevron} ${foodOpen ? styles.chevronOpen : ""}`} width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {foodOpen && (
              <div className={styles.dropdown}>
                <a href="#" className={styles.dropdownItem}>Explore Foods</a>
                <a href="#" className={styles.dropdownItem}>Healthy Recipes</a>
                <a href="#" className={styles.dropdownItem}>Food Database</a>
              </div>
            )}
          </div>
        </div>

        {/* Auth */}
        <div className={styles.navActions}>
          <a href="#" className={styles.signIn} id="nav-signin">Sign in</a>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.getOlive}
            id="nav-get-olive"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Olive →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMobileOpen(!mobileOpen)}
          id="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <a href="#" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Solutions</a>
          <a href="#features" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#pricing" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Blog</a>
          <a href="#restaurants" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Restaurants</a>
          <a href="#" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Food</a>
          <a href="#" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Sign in</a>
          <a
            href="https://apps.apple.com/us/app/olive-holistic-food-scanner/id6739765789"
            className={styles.mobileGetOlive}
            onClick={() => setMobileOpen(false)}
          >
            Get Olive →
          </a>
        </div>
      )}
    </nav>
  );
}
