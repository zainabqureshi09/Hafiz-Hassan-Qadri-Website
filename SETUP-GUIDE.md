# 🌟 Hafiz Hassan Next.js Website - Setup Guide

## ✅ Build Successful!

Your modern, attractive Next.js website has been successfully built!

## 🚀 Running the Website

### Development Mode (Already Running)
The development server is now running at:
**http://localhost:3000**

### Commands Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📁 Project Structure

```
hafiz-hassan-nextjs/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx        # About page
│   │   ├── contact/
│   │   │   └── page.tsx        # Contact page
│   │   ├── events/
│   │   │   └── page.tsx        # Events page
│   │   ├── naats/
│   │   │   └── page.tsx        # Naats/Media page
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/
│   │   ├── FeaturedVideos.tsx  # Featured videos section
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Hero.tsx            # Hero section
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── VideoCard.tsx       # Video card component
│   │   └── WhatsAppButton.tsx  # Floating WhatsApp button
│   └── lib/
├── public/
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Design Features

### Color Scheme
- **Primary Green**: #0b3d2e (Islamic green)
- **Gold**: #d4af37 (Premium accent)
- **Cream**: #f8f9fa (Background)

### Animations
- **Framer Motion**: Smooth page transitions
- **Hover Effects**: Card lifts and glows
- **Scroll Animations**: Fade-in on scroll
- **Islamic Patterns**: Decorative backgrounds

### Typography
- **Headings**: Playfair Display (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Arabic**: Traditional Arabic font

## 🔧 Customization Guide

### 1. Update Contact Information

Edit these files:
- `src/components/Footer.tsx` (line ~100)
- `src/app/contact/page.tsx` (line ~130)
- `src/components/WhatsAppButton.tsx` (line ~11)

Replace `920000000000` with actual WhatsApp number.

### 2. Add Real YouTube Videos

Edit these files and replace `dQw4w9WgXcQ` with actual video IDs:
- `src/components/FeaturedVideos.tsx`
- `src/app/naats/page.tsx`

Example:
```typescript
{ videoId: 'ACTUAL_VIDEO_ID', title: 'Naat Title', category: 'naat', ... }
```

### 3. Update Social Media Links

Edit `src/components/Footer.tsx` and `src/app/contact/page.tsx`:
```typescript
{ href: 'https://facebook.com/yourpage', ... }
{ href: 'https://instagram.com/yourprofile', ... }
```

### 4. Modify Events

Edit `src/app/events/page.tsx` to update upcoming events:
```typescript
const upcomingEvents = [
  {
    day: '15',
    month: 'April 2026',
    title: 'Your Event Title',
    location: 'Event Location',
    time: '7:00 PM - 10:00 PM',
    description: 'Event description...',
  },
];
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

### Deploy to Netlify

```bash
npm run build
# Connect Netlify to GitHub or deploy manually
```

### Deploy to Any Host

```bash
npm run build
npm start
# Runs on port 3000
```

## 📱 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, featured videos, about preview |
| About | `/about` | Biography, journey, mission |
| Naats | `/naats` | Video gallery with filters |
| Events | `/events` | Upcoming events, booking |
| Contact | `/contact` | Contact form, FAQ |

## 🎯 Key Features

✅ Fully responsive (mobile, tablet, desktop)
✅ Smooth animations with Framer Motion
✅ YouTube video integration
✅ Category filter for Naats
✅ Contact form with validation
✅ Floating WhatsApp button
✅ SEO optimized
✅ Fast loading with Next.js
✅ Islamic design patterns
✅ Premium color scheme

## 🔍 SEO Configuration

Edit `src/app/layout.tsx` to update:
- Page title
- Meta description
- Keywords
- Open Graph tags

## 📊 Performance Tips

1. **Images**: Use WebP format, optimize sizes
2. **Videos**: Use YouTube embeds (lazy loaded)
3. **Fonts**: Using Next.js font optimization
4. **Code**: Automatic code splitting by Next.js

## 🛠️ Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### TypeScript Errors
```bash
# Check types
npx tsc --noEmit
```

## 📞 Support

For questions or issues:
1. Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
2. Framer Motion docs: [framer.com/motion](https://www.framer.com/motion/)
3. Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

**Built with ❤️ for the love of Prophet Muhammad ﷺ**

Voice of عشقِ رسول ﷺ
