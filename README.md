# Shubham Shelar — Creative Developer Portfolio

A premium, highly interactive personal portfolio website featuring a 360° scroll-controlled hero rotation, cinematic animations, and modern full-stack development.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# 1. Clone or download the project
cd shubham-shelar-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx          # 360° rotation hero component
│   └── Navigation.tsx    # Sticky navigation with mobile menu
├── sections/
│   ├── About.tsx         # About section with stats & marquee
│   ├── Work.tsx          # Selected projects showcase
│   ├── Skills.tsx        # Technical skills by category
│   ├── Services.tsx      # Client-focused services
│   └── Contact.tsx       # Contact form & social links
├── App.tsx               # Main app component with Lenis setup
├── main.tsx              # React entry point
└── index.css             # Tailwind + custom styles
```

## 🎨 Design System

**Color Palette:**
- Primary: `stone-950` (ink)
- Background: `stone-50` (paper)
- Accents: `stone-600` (muted), `stone-900` (dark)

**Typography:**
- Font Family: Inter (system default)
- Headlines: Light weight (300)
- Body: Regular weight (400)
- All caps labels: Uppercase tracking

**Spacing & Layout:**
- Max width: 6xl (1152px)
- Grid gaps: 8px to 12px
- Padding: 8px units

## 🌟 Key Features

### 1. Hero Section — 360° Rotation
The hero rotates a full 360° as you scroll, controlled by GSAP ScrollTrigger. The implementation uses canvas rendering for smooth performance.

**How it works:**
- Scroll position directly controls rotation progress
- Subject stays centered and constant in scale
- Rotation completes exactly at the end of hero section
- Smooth, linear motion with no jumps

**To customize:**
- Replace `/assets/hero-portrait.jpg` with your actual portrait
- Adjust rotation speed in `Hero.tsx` ScrollTrigger settings
- Modify the text overlay in the hero component

### 2. Smooth Scrolling (Lenis)
Integrated Lenis for buttery smooth scrolling with custom easing. Configured in `App.tsx`.

### 3. Navigation
- Sticky header with scroll-triggered styling
- Mobile fullscreen menu
- Accessible keyboard navigation

### 4. Marquee Animation
Continuous horizontal scroll effect in About section. Configured in Tailwind config.

### 5. Responsive Design
- Mobile-first approach
- Tailwind breakpoints
- Touch-friendly interactions
- Optimized performance

## 🖼️ Adding Your Hero Image

1. **Prepare your image:**
   - Format: JPEG or WebP (recommended)
   - Resolution: 1200x1400px minimum
   - Style: Upper-body portrait, centered, professional lighting
   - File size: Optimize to < 200KB

2. **Add to project:**
   ```bash
   # Create assets folder if needed
   mkdir -p public/assets
   
   # Place your image
   cp your-portrait.jpg public/assets/hero-portrait.jpg
   ```

3. **Update Hero component:**
   In `Hero.tsx`, the image path is already set to `/assets/hero-portrait.jpg`

## 📝 Content Updates

### Projects (Work section)
Edit `src/sections/Work.tsx`:
```typescript
const projects: Project[] = [
  {
    id: '1',
    title: 'Your Project Title',
    category: 'Category',
    description: 'Description',
    technologies: ['Tech1', 'Tech2'],
    image: '/assets/project-1.jpg',
  },
  // Add more projects
];
```

### Skills
Edit `src/sections/Skills.tsx`:
```typescript
const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', /* ... */],
  },
  // Add more categories
];
```

### Stats
Edit `src/sections/About.tsx`:
```typescript
const stats = [
  { label: 'LeetCode Problems', value: '400+' },
  // Update values
];
```

### Contact Info
Edit `src/sections/Contact.tsx`:
- Email: Update `mailto:shubham@example.com`
- Social links: Update LinkedIn, GitHub, Instagram URLs
- Form handling: Integrate with your backend or email service

## 🎬 Animation Details

**GSAP ScrollTrigger:**
- Hero rotation controlled by scroll position
- Smooth, linear tweening
- GPU-accelerated transforms

**Framer Motion (ready to use):**
- Add entrance animations to sections
- Micro-interactions on hover
- Staggered text reveals

**Example - Section entrance animation:**
```typescript
import { motion } from 'framer-motion';

<motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Your Section Title
</motion.h2>
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Manual Build
```bash
# Create production build
npm run build

# Preview locally
npm run preview

# Deploy dist/ folder to your hosting
```

**Vercel Config (`vercel.json`):**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

## Search engine indexing

- The page title, canonical URL, social preview metadata, and Person/WebSite JSON-LD are defined in `index.html`.
- Vite copies `public/robots.txt` and `public/sitemap.xml` into the deployed output. The sitemap lists only the canonical portfolio homepage.
- For Google Search Console, add the URL-prefix property `https://shubham8753.github.io/shubham-shelar-portfolio/`. If you choose HTML tag verification, paste the exact meta tag supplied by Google into `index.html` inside `<head>`, replacing the marked comment; do not use a placeholder token.
- After verification and deployment, submit `https://shubham8753.github.io/shubham-shelar-portfolio/sitemap.xml` in Search Console and request indexing for the homepage.
- This is a client-rendered React application. Google can render JavaScript, but discovery may take longer than with pre-rendered HTML; consider static pre-rendering only if Search Console reports rendering or indexing problems.
- GitHub Pages project sites are hosted beneath a path on `github.io`. The deployed `robots.txt` is consequently under the project path, not the host-level `/robots.txt`; the latter can only be managed by the owner of the `shubham8753.github.io` site. Submit the sitemap directly in Search Console as well.

## ⚡ Performance Optimizations

- **Image Optimization:** Use WebP format, compress to < 200KB
- **Lazy Loading:** Below-the-fold images load on demand
- **Code Splitting:** React components split by route
- **CSS Purging:** Tailwind removes unused styles
- **GPU Acceleration:** Use `will-change` on animated elements

## 🔧 Configuration Files

- `tailwind.config.js` — Tailwind theme customization
- `vite.config.ts` — Vite build configuration
- `tsconfig.json` — TypeScript settings
- `postcss.config.js` — PostCSS plugins

## 📱 Responsive Breakpoints

- Mobile: < 768px (`md:` in Tailwind)
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML (`<nav>`, `<section>`, `<main>`)
- ARIA labels on buttons and interactive elements
- Keyboard navigation support
- Focus visible styles
- Reduced motion preferences respected

## 🐛 Troubleshooting

**Hero image not showing:**
- Check file exists at `public/assets/hero-portrait.jpg`
- Verify image format (JPEG/WebP)
- Check browser console for errors

**Scroll jank:**
- Reduce animation complexity
- Use GPU transforms (not position/top/left)
- Profile with Chrome DevTools

**Lenis not smooth:**
- Clear browser cache
- Check for conflicting scroll listeners
- Reduce animation count during scroll

## 📚 Tech Stack

- **Framework:** React 18 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS
- **Animations:** GSAP, Framer Motion
- **Smooth Scroll:** Lenis
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🎯 Next Steps

1. ✅ Add your hero portrait image
2. ✅ Update projects in Work section
3. ✅ Customize contact email and social links
4. ✅ Add project images to `/public/assets/`
5. ✅ Configure form submission (Formspree, Supabase, etc.)
6. ✅ Deploy to Vercel
7. ✅ Set up custom domain

## 📞 Support

For questions or issues:
- Check the component comments
- Review GSAP documentation: https://gsap.com
- Tailwind CSS docs: https://tailwindcss.com
- Vite docs: https://vitejs.dev

---

**Built with creativity + code** ✨

## Visit counter

The footer shows a running visit count. It needs a small database:

1. Create a free Redis database at upstash.com.
2. In Vercel, add the environment variables `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (from the Upstash REST API section).
3. Redeploy. Each browser session adds one visit. Until the variables exist, the counter stays hidden.

It does not run under `npm run dev`, only on Vercel (or with `vercel dev`).
