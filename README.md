# 🔄 SwapMySkill - Trade Skills, Not Money

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Three.js](https://img.shields.io/badge/Three.js-r181-black?style=flat-square&logo=three.js)](https://threejs.org/)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg?style=flat-square)](LICENSE)

**SwapMySkill** is a cutting-edge, visually immersive skill-exchange platform designed to connect talent without the need for financial transactions. Built with a focus on high-performance animations, responsive design, and exceptional user experience.

---

## ✨ Features

### 🎨 Visual & UX Excellence
- **Immersive 3D Hero:** Dynamic Three.js visualizations for a modern, high-tech feel.
- **Fluid Animations:** Seamless transitions powered by Framer Motion and GSAP.
- **Smooth Scrolling:** Integrated Lenis for a premium, buttery-smooth browsing experience.
- **Pixel-Perfect Responsive Design:** Optimized for all devices, from mobile to ultra-wide displays.
- **Modern Typography:** Clean, readable geometric fonts (Inter & Plus Jakarta Sans).

### 🚀 High-Level SEO & Performance
- **Optimized Metadata:** Comprehensive meta tags, OpenGraph, and Twitter cards for maximum social visibility.
- **Structured Data:** Integrated JSON-LD (Schema.org) for enhanced search engine results.
- **Sitemap & Robots:** Fully configured `sitemap.xml` and `robots.txt` for efficient crawling.
- **Analytics Ready:** Pre-configured Google Analytics and speed insights tracking.
- **PWA Ready:** Web manifest included for native-like mobile experience.

### 🛡️ Robust Architecture
- **Next.js 15 (App Router):** Leveraging the latest React features and server-side optimization.
- **Shadcn UI & Radix UI:** Accessible, customizable, and high-quality UI components.
- **Modular Component Design:** Highly reusable and maintainable codebase.

---

## 🛠️ Tech Stack

- **Core:** [Next.js](https://nextjs.org/), [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), [Sass (SCSS)](https://sass-lang.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/), [Lenis](https://lenis.darkroom.engineering/)
- **3D Graphics:** [Three.js](https://threejs.org/)
- **UI Components:** [Shadcn/UI](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/)

---

## 📁 Project Structure

```bash
src/
├── app/              # Next.js App Router (Layouts, Pages, Styles)
├── components/       # UI Components (Feature-specific & Common)
│   ├── ui/           # Radix-based base components
│   └── ...           # Specialized animations & sections
├── contexts/         # React Contexts (User, Notifications)
├── lib/              # Utilities, Hooks, and API helpers
└── styles/           # Global styles and Design Tokens
public/               # Static assets (Images, Icons, SEO files)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/swapmyskill.git
   cd swapmyskill
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open the project:**
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 📦 Deployment

The project is optimized for deployment on [Vercel](https://vercel.com) or [Firebase Hosting](https://firebase.google.com/docs/hosting).

```bash
# Build for production
npm run build

# Firebase deployment (if configured)
npm run firebase-deploy
```

---

## 📄 License

This project is proprietary and confidential. All rights reserved.
