# Hafiz Hassan Official Website - Next.js

A modern, elegant Islamic website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion for Hafiz Hassan - a passionate Naat Khwaan.

## 🌟 Features

- **Modern Design**: Premium Islamic theme with dark green (#0b3d2e) and gold accents
- **Smooth Animations**: Powered by Framer Motion for buttery-smooth transitions
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **YouTube Integration**: Embedded videos from Hafiz Hassan's channel
- **Interactive Components**: Filter tabs, contact form, audio player UI
- **SEO Optimized**: Meta tags, Open Graph, and semantic HTML
- **Fast Performance**: Next.js App Router with optimized loading

## 📁 Pages

1. **Home** - Hero section, featured videos, about preview, categories
2. **About** - Biography, journey timeline, mission, achievements
3. **Naats** - Video gallery with category filters, audio section
4. **Events** - Upcoming events, booking information, locations
5. **Contact** - Contact form, social links, FAQ section

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd C:\Users\zaina\hafiz-hassan-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Update Contact Information

Edit the following files to update contact details:

- `src/components/Footer.tsx` - Footer contact info
- `src/app/contact/page.tsx` - Contact page details
- `src/components/WhatsAppButton.tsx` - WhatsApp number

### Add YouTube Videos

Replace placeholder video IDs in:

- `src/components/FeaturedVideos.tsx`
- `src/app/naats/page.tsx`

Update the `videoId` fields with actual YouTube video IDs from Hafiz Hassan's channel.

### Color Scheme

The theme colors are defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#0b3d2e',  // Dark Green
    dark: '#07291f',
    light: '#145240',
  },
  gold: {
    DEFAULT: '#d4af37',  // Gold
    light: '#f4d03f',
    dark: '#b8941f',
  },
}
```

## 📱 Components

- **Navbar** - Fixed navigation with mobile menu
- **Hero** - Animated hero section with Islamic patterns
- **FeaturedVideos** - Video grid with YouTube embeds
- **VideoCard** - Individual video card with hover effects
- **Footer** - Site footer with social links
- **WhatsAppButton** - Floating WhatsApp CTA

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Font Awesome
- **Deployment**: Vercel (recommended)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically on push

### Deploy to Other Platforms

```bash
npm run build
# Output in .next folder
```

## 📝 To-Do

- [ ] Connect YouTube Data API for dynamic video loading
- [ ] Add real backend for contact form
- [ ] Implement audio download functionality
- [ ] Add event booking system
- [ ] Integrate Google Analytics

## 🤝 Contributing

This is a personal website project. For questions or suggestions, please contact through the website.

## 📄 License

All rights reserved © 2026 Hafiz Hassan

## 🙏 Credits

- Designed and developed with ❤️ for the love of Prophet Muhammad ﷺ
- Islamic patterns and motifs inspired by traditional Islamic art

---

**Voice of عشقِ رسول ﷺ**
