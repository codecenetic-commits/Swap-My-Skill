# SwapMySkill - Skill Exchange Platform

A visually stunning, responsive landing page for SwapMySkill - a skill-for-skill exchange marketplace. The focus is entirely on visual design, animations, responsiveness, and UX with no business logic or backend integration.

![SwapMySkill Preview](public/logo.svg)

## 🌟 Overview

SwapMySkill is a platform where users can exchange skills instead of money. Create a profile, list your skills, connect with others, and trade knowledge directly.

## 🛠️ Technologies Used

- **Next.js 14** (App Router)
- **Tailwind CSS** (Utility-first styling)
- **Framer Motion** (UI micro-interactions)
- **Lenis** (Smooth scroll)
- **GSAP** (Complex timeline/scroll triggers)
- **Three.js** (Subtle hero/ambient 3D)
- **Shadcn/UI + Radix UI** (Accessible UI primitives)
- **SCSS** (Custom styling tokens)

## ✨ Key Features

### Visual Design
- Pixel-perfect responsive layout (mobile → tablet → desktop)
- Immersive hero section with 3D visualization
- Clean geometric typography with Inter and Plus Jakarta Sans
- Custom color system with CSS variables and Tailwind theme extension
- Consistent visual system with cards, badges, and microcards

### Animations
- Smooth scroll with Lenis
- Framer Motion for UI micro-interactions
- GSAP for complex scroll-triggered animations
- Three.js for 3D visualizations
- GPU-friendly transforms for optimal performance
- Respect for `prefers-reduced-motion` media query

### Accessibility
- Semantic HTML structure
- Keyboard-focus states
- ARIA attributes on interactive elements
- Color contrast >= 4.5:1 for body text
- Screen reader friendly content

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── design/
│       └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── ThreeScene.tsx
│   ├── StepFlow.tsx
│   ├── FeaturedExchanges.tsx
│   ├── ExploreSkills.tsx
│   ├── TrustAndSafety.tsx
│   ├── CreatorGrowth.tsx
│   ├── Testimonials.tsx
│   ├── PricingAndFAQ.tsx
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   ├── LenisProvider.tsx
│   └── [Additional component demos]
├── lib/
│   ├── utils.ts
│   ├── scrollUtils.ts
│   └── threeUtils.ts
├── styles/
│   ├── globals.scss
│   ├── animation-performance.scss
│   └── accessibility.md
└── public/
    ├── logo.svg
    └── avatars/
```

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Deployment

- Build command: `npm run build`
- Export command: `npm run export`
- Ready for deployment to Vercel or any Next.js compatible hosting platform

## 🧪 Testing

Refer to [TESTING.md](TESTING.md) for comprehensive testing guidelines including cross-browser compatibility, device testing, performance testing, and accessibility testing.

## 📖 Documentation

- [Project Summary](PROJECT_SUMMARY.md)
- [Design System](src/styles/DESIGN_SYSTEM.md)
- [Animation Performance Guidelines](src/styles/animation-performance.scss)
- [Accessibility Features](src/styles/accessibility.md)

## 🔮 Future Enhancements

- Light/dark theme toggle with localStorage persistence
- Tiny onboarding modal to demonstrate matching flow
- Lottie for simple animated icons
- Additional animation libraries for specific use cases
- Performance monitoring and optimization

## 🤝 Contributing

This project demonstrates a modern, visually appealing, and highly functional web application built with cutting-edge technologies. It showcases best practices in responsive design, accessibility, performance optimization, and user experience.

## 📄 License

This project is proprietary and confidential. All rights reserved.