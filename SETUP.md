# 🚀 Quick Start Guide

Follow these steps to get your Trust Bytes website up and running!

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including Next.js, React, Tailwind CSS, Framer Motion, and TypeScript.

## Step 2: Start Development Server

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

## Step 3: What You'll See

✅ Modern hero section with animated gradients
✅ Company vision and mission
✅ IT services showcase
✅ Security features section
✅ Benefits and differentiators
✅ Contact form
✅ Professional footer

## Step 4: Customize Your Content

### Update Contact Information

Edit [components/sections/contact.tsx](components/sections/contact.tsx) and [components/sections/footer.tsx](components/sections/footer.tsx):

```typescript
// Change phone number, email, address to your own
Phone: "+966 51 025 1410" // Update this
Email: "info@bytevtech.com" // Update this
Address: "Your address here" // Update this
```

### Update Services

Edit [components/sections/services.tsx](components/sections/services.tsx):

```typescript
const services = [
  {
    icon: Shield,
    title: 'Your Service Name',
    description: 'Your service description',
  },
  // Add or modify services
]
```

### Update Hero Text

Edit [components/sections/hero.tsx](components/sections/hero.tsx):

```typescript
<h1>
  IT Solutions for{' '}
  <span className="text-gradient">Your Business</span>
</h1>
```

### Change Colors

Edit [app/globals.css](app/globals.css):

```css
:root {
  --primary: 217.2 91.2% 59.8%; /* Blue - change these values */
  --accent: 268 91% 65%;         /* Purple - change these values */
}
```

## Step 5: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a static website in the `out/` folder that you can host anywhere!

## Step 6: Deploy

### Option A: Vercel (Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Option B: Netlify

1. Run `npm run build`
2. Drag the `out/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Option C: Any Static Host

Upload the contents of the `out/` folder to:
- GitHub Pages
- AWS S3
- Google Cloud Storage
- Any web hosting provider

## 🎨 Design System

### Components Available

- **Button**: Primary, outline, ghost, and gradient variants
- **Card**: Glass effect cards with hover animations
- **AnimatedSection**: Scroll-triggered animations
- **SlideIn**: Directional slide animations
- **FadeIn**: Simple fade animations

### Using Components

```typescript
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

<Button variant="gradient" size="lg">
  Click Me
</Button>

<Card>
  Your content here
</Card>
```

## 🎭 Animation Tips

All sections automatically animate on scroll. To add animations to new components:

```typescript
import { AnimatedSection } from '@/components/ui/animated-components'

<AnimatedSection delay={0.2}>
  Your content here
</AnimatedSection>
```

## 📱 Responsive Design

The site is fully responsive! Test it:
- Desktop: 1920px+
- Laptop: 1440px
- Tablet: 768px
- Mobile: 375px

## 🐛 Troubleshooting

**Issue**: `Module not found` errors
**Solution**: Run `npm install` again

**Issue**: Styling not working
**Solution**: Make sure Tailwind CSS is compiled. Restart dev server.

**Issue**: Animations not smooth
**Solution**: Check browser hardware acceleration is enabled

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 🎉 You're All Set!

Your modern IT solutions website is ready to go. Customize the content, deploy it, and start impressing your visitors!

Need help? Check the [README.md](README.md) for more details.
