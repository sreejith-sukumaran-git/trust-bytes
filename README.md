# Trust Bytes - Modern IT Solutions Website

A stunning, production-ready static website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Inspired by enterprise IT solutions providers with a modern, premium aesthetic.

## ✨ Features

- 🎨 **Modern Design**: Dark theme with gradient accents, glassmorphism effects, and premium SaaS-like aesthetic
- ⚡ **Performance**: Static site generation with Next.js 14 App Router for optimal performance
- 📱 **Fully Responsive**: Mobile-first design that looks great on all devices
- 🎭 **Smooth Animations**: Subtle, professional animations using Framer Motion
- ♿ **Accessible**: Built with ARIA best practices for accessibility
- 🔍 **SEO Optimized**: Meta tags, semantic HTML, and optimized structure
- 🎯 **Type Safe**: Written in TypeScript for better development experience
- 🎨 **Tailwind CSS**: Utility-first styling with custom configuration
- 📦 **Component Library**: Reusable, well-structured components

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## 📁 Project Structure

```
trust-bytes/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main landing page
│   └── globals.css          # Global styles and CSS variables
├── components/
│   ├── sections/            # Page sections
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── services.tsx
│   │   ├── security.tsx
│   │   ├── benefits.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── ui/                  # Reusable UI components
│       ├── animated-components.tsx
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts             # Utility functions
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Step 1: Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Step 2: Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Step 3: Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This creates a static export in the `out/` directory.

### Step 4: Preview Production Build

```bash
# Serve the static files (you can use any static server)
npx serve@latest out
```

## 📦 Static Export

This project is configured for static export (`output: 'export'` in `next.config.js`), making it perfect for:

- Static hosting services (Vercel, Netlify, GitHub Pages)
- CDN deployment
- Traditional web hosting
- AWS S3 + CloudFront
- Any static file server

## 🎨 Customization

### Colors

Edit the color variables in [app/globals.css](app/globals.css):

```css
:root {
  --primary: 217.2 91.2% 59.8%;
  --accent: 268 91% 65%;
  /* ... more colors */
}
```

### Content

Update the content in the respective component files:
- Hero: [components/sections/hero.tsx](components/sections/hero.tsx)
- Services: [components/sections/services.tsx](components/sections/services.tsx)
- Contact: [components/sections/contact.tsx](components/sections/contact.tsx)

### Animations

Adjust animation timings and effects in [components/ui/animated-components.tsx](components/ui/animated-components.tsx)

## 📱 Sections Included

1. **Hero Section**: Eye-catching hero with animated gradients and CTAs
2. **About Section**: Vision, mission, and company stats
3. **Services Section**: Comprehensive IT solutions showcase
4. **Security Section**: Cybersecurity features and benefits
5. **Benefits Section**: Key differentiators and value propositions
6. **Contact Section**: Contact form and company information
7. **Footer**: Links, social media, and copyright information

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build the project
npm run build

# Deploy the 'out' folder to Netlify
```

### GitHub Pages

```bash
# Build the project
npm run build

# Deploy the 'out' folder to gh-pages branch
```

## 🔧 Configuration Files

- **next.config.js**: Next.js configuration with static export enabled
- **tailwind.config.ts**: Tailwind CSS theme customization
- **tsconfig.json**: TypeScript compiler options
- **postcss.config.js**: PostCSS configuration for Tailwind

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For support, email info@bytevtech.com or open an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
