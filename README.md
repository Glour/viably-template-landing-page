# 🚀 Landing Page - Modern Next.js Template

A beautiful, responsive landing page built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Perfect for SaaS products, startups, or any business that needs a professional web presence.

## ✨ Features

- 🎨 **Modern Design** - Clean, professional UI with smooth animations
- 📱 **Fully Responsive** - Looks great on all devices
- ⚡ **Lightning Fast** - Optimized for performance with Next.js 14
- 🎯 **SEO Friendly** - Built-in SEO optimization
- 🛠 **Easy to Customize** - Well-organized components
- 💅 **Tailwind CSS** - Utility-first styling

## 📦 Sections Included

- ✅ Hero Section with CTA
- ✅ Features Grid (6 features)
- ✅ Pricing Table (3 tiers)
- ✅ Contact Form
- ✅ Footer with Links

## 🚀 Quick Start

### Local Development

1. **Clone and install:**
```bash
git clone https://github.com/magnetapp/viably-template-landing-page.git
cd viably-template-landing-page
npm install
```

2. **Run development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
```bash
npm run build
npm start
```

## 🎨 Customization

### Update Content

Edit the components in `/components`:

- `Hero.tsx` - Main hero section
- `Features.tsx` - Features grid
- `Pricing.tsx` - Pricing plans
- `Contact.tsx` - Contact form
- `Footer.tsx` - Footer links

### Change Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your colors here
      },
    },
  },
}
```

### Update Metadata

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Product Name",
  description: "Your description",
};
```

## 🐳 Docker Deployment

### Build and Run

```bash
docker build -t landing-page .
docker run -p 3000:3000 landing-page
```

### Docker Compose

```bash
docker-compose up -d
```

## ☁️ Cloud Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Click the button above
2. Connect your GitHub repository
3. Deploy!

### Netlify

1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### VPS (Ubuntu/Debian)

```bash
chmod +x deploy.sh
./deploy.sh
```

## 📁 Project Structure

```
landing-page/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── Features.tsx      # Features grid
│   ├── Pricing.tsx       # Pricing table
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── public/               # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** React Icons
- **Fonts:** Google Fonts (Inter)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance

- ⚡ Lighthouse Score: 95+
- 📦 Bundle Size: < 100KB (gzipped)
- 🚀 First Contentful Paint: < 1s

## 🔧 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_NAME=Your Site
NEXT_PUBLIC_SITE_URL=https://yoursite.com
```

## 📄 License

MIT License - free to use for commercial projects!

## 🤝 Support

Created with ❤️ by [Viably](https://github.com/magnetapp/viably)

Need help? Open an issue!

---

**Made with Viably Template Generator** 🎨

### Live Demo

[View Demo](https://viably-landing.vercel.app) (Deploy to see your own!)
