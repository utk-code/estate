# THE SANCTUARY — Ultra-Luxury Architectural Estate

An editorial, cinematic architectural web experience designed for an ultra-luxury residence. Built with React 19, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, Lenis smooth scrolling, and Framer Motion.

## Features

- **Kinetic Drone Canvas Scroller**: 490 high-definition WebP frames scrubbed seamlessly to scroll progress via HTML5 Canvas with dual-buffer acceleration.
- **Cinzel Roman Architectural Inscription Typography**: High-contrast Roman stone-cut titling paired with Playfair Display and Plus Jakarta Sans.
- **Cardless Staggered Spatial Gallery**: Organic architectural photography reveals powered by Framer Motion layout animations and depth-of-field hover transitions.
- **Dual-Axis Horizontal Blueprint Gallery**: GSAP ScrollTrigger pinned horizontal scroll showcasing floor plans, structural finishes, and landscape design.
- **Lossless Spatial Audio**: Ambient soundscape with smooth gain ramping and interactive mute toggle.
- **Liquid Shader Backdrop**: Flowing organic SVG liquid animation for the private viewing inquiry section.
- **Fully Responsive & Accessible**: Custom optical clamp scaling, WCAG 2.2 AA compliant contrast, reduced-motion fallbacks, and mobile touch optimization.

## Quick Start (Development)

```bash
# Install dependencies
npm install

# Start local development server
npm run dev
```

## Production Build

```bash
npm run build
```

## GitHub Pages Deployment

This repository is pre-configured to deploy directly from root (`/`):

1. Go to repository **Settings** > **Pages**.
2. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` and `/ (root)`.
   - Click **Save**.
3. Or alternatively select **GitHub Actions** — an automated workflow (`.github/workflows/deploy.yml`) is already included.
