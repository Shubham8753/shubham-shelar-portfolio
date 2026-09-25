# Portfolio Setup Checklist

## ✅ Initial Setup

- [ ] Download/clone all project files
- [ ] Run `npm install` to install dependencies
- [ ] Run `npm run dev` to start development server
- [ ] Verify site opens at `http://localhost:3000`

## 📸 Hero Image

- [ ] Prepare your portrait image (1200x1400px, < 200KB)
- [ ] Place in `public/assets/hero-portrait.jpg`
- [ ] Test rotation in browser (scroll on hero section)
- [ ] Adjust scale/position if needed in `src/components/Hero.tsx`

## ✏️ Content Updates

### About Section (`src/sections/About.tsx`)
- [ ] Update stats (LeetCode, CGPA, Community, Projects)
- [ ] Edit the About description text
- [ ] Update marquee items if needed

### Work Section (`src/sections/Work.tsx`)
- [ ] Add your 4 projects with titles & descriptions
- [ ] Add project images to `public/assets/`
- [ ] Update technology tags
- [ ] Add project links

### Skills Section (`src/sections/Skills.tsx`)
- [ ] Review and customize skill categories
- [ ] Add/remove skills based on your expertise

### Services Section (`src/sections/Services.tsx`)
- [ ] Customize service descriptions
- [ ] Update technology stacks

### Contact Section (`src/sections/Contact.tsx`)
- [ ] Update email address
- [ ] Add LinkedIn URL
- [ ] Add GitHub URL
- [ ] Add Instagram URL (optional)
- [ ] Set up form submission (Formspree, SendGrid, etc.)

### Navigation (`src/components/Navigation.tsx`)
- [ ] Update CTA button text if needed
- [ ] Verify all nav links work

## 🎨 Customization

- [ ] Review color palette in `tailwind.config.js`
- [ ] Adjust hero text positioning if needed
- [ ] Test responsive design on mobile
- [ ] Review typography and font sizes

## 🖼️ Assets

Create `public/assets/` folder with:
- [ ] `hero-portrait.jpg` — Your main hero image
- [ ] `project-1.jpg` — First project image
- [ ] `project-2.jpg` — Second project image
- [ ] `project-3.jpg` — Third project image
- [ ] `project-4.jpg` — Fourth project image

## 🔗 Links & Social

- [ ] Email: Update `shubham@example.com` → your email
- [ ] LinkedIn: Update profile URL
- [ ] GitHub: Update profile URL
- [ ] Instagram: Add your handle (optional)
- [ ] Portfolio links: Update project URLs

## 🚀 Before Deployment

- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on mobile (iOS Safari, Chrome Mobile)
- [ ] Check all links work
- [ ] Verify form submission works
- [ ] Run `npm run build` and verify no errors
- [ ] Test production build with `npm run preview`

## 🌐 Deployment (Vercel)

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Sign up at vercel.com
- [ ] Connect GitHub account
- [ ] Import project
- [ ] Configure environment variables (if needed)
- [ ] Deploy!

## 📋 Optional Enhancements

- [ ] Set up custom domain
- [ ] Add Google Analytics
- [ ] Add meta tags for SEO
- [ ] Add favicon
- [ ] Set up 404 page
- [ ] Add sitemap.xml
- [ ] Implement form backend (Formspree, Supabase, etc.)

## 🎬 Animation Tweaks

- [ ] Test Lenis scroll smoothness
- [ ] Adjust hero rotation speed if needed
- [ ] Add section entrance animations (optional)
- [ ] Test on slower devices

## ✨ Quality Checks

- [ ] No console errors
- [ ] All images optimized
- [ ] No broken links
- [ ] Mobile navigation works
- [ ] Touch interactions work on mobile
- [ ] Keyboard navigation works
- [ ] Contrast meets accessibility standards

## 📦 File Structure Verification

```
shubham-shelar-portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   └── Navigation.tsx
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Work.tsx
│   │   ├── Skills.tsx
│   │   ├── Services.tsx
│   │   └── Contact.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── assets/
│       ├── hero-portrait.jpg
│       ├── project-1.jpg
│       ├── project-2.jpg
│       ├── project-3.jpg
│       └── project-4.jpg
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── index.html
├── README.md
├── HERO_IMPLEMENTATION.md
└── .gitignore
```

---

## 🆘 Need Help?

- **Hero rotation issues?** → See `HERO_IMPLEMENTATION.md`
- **Styling questions?** → Check `tailwind.config.js` and `index.css`
- **Deployment help?** → See README.md Deployment section

**Ready to launch?** You're all set! 🚀
