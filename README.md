# Olive App Frontend Clone

**Live Demo:** [https://hire-my.vercel.app/](https://hire-my.vercel.app/)
**GitHub Repository:** [https://github.com/mayank123hangsh00/HireMy](https://github.com/mayank123hangsh00/HireMy)

This project is a high-fidelity frontend clone of the [Olive App landing page](https://www.oliveapp.com/), created as part of a frontend engineering assessment.

## 🚀 Overview

The goal of this project was to recreate the Olive App landing page as closely as possible based on the provided design reference. 

Key features implemented:
- **Pixel-perfect Design**: Accurate recreation of typography, color schemes, and layout.
- **Responsive Layout**: Adapts gracefully to different screen sizes (desktop, tablet, mobile).
- **Modern UI Components**: Interactive elements including dropdown menus, pricing toggles, and FAQ accordions.
- **Micro-animations**: Smooth hover effects, scrolling tickers, and floating elements (like the hero phone mockup) to bring the design to life.
- **Component-Driven Architecture**: Modular and reusable React components using Next.js App Router.

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS Modules (for scoped, predictable styles without utility-class clutter)
- **Fonts**: Inter (Google Fonts)

## 📦 Getting Started

First, make sure you have Node.js installed, then clone the repository and install dependencies:

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🗂️ Project Structure

- `app/page.tsx` - Main landing page assembling all components
- `app/globals.css` - Global design tokens (CSS variables) and base styles
- `app/components/` - Modular UI sections:
  - `Navbar` - Sticky navigation with dropdowns and mobile menu
  - `Hero` - Top section with animated phone mockup
  - `HowItWorks` - 3-step process with scrolling ticker
  - `Features` - Core value propositions
  - `Testimonials` - User reviews grid
  - `Comparison` - Feature comparison table
  - `Pricing` - Monthly/Yearly subscription toggle
  - `FAQ` - Interactive accordion questions
  - `CTABanner` - Bottom call-to-action
  - `Footer` - Links and newsletter signup

## 🎨 Design Approach

I chose to use CSS Modules and native CSS Variables for styling instead of Tailwind. This approach allows for a cleaner DOM structure and makes it easier to maintain the specific design tokens (colors, shadows, radiuses) defined for the Olive brand without relying on utility classes, ensuring a maintainable and scalable frontend architecture.
