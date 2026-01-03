# Design System Implementation - Deployment Guide

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation Steps

1. **Design tokens are already configured**:
   - `src/design-system/design-tokens.json`
   - `src/design-system/tokens.css`
   - `tailwind.config.js`
   - `postcss.config.js`

2. **Dependencies installed**:
   - tailwindcss
   - postcss
   - autoprefixer
   - @heroicons/react
   - @headlessui/react

3. **Components created**:
   - `src/components/Nav.tsx`
   - `src/components/ProductCard.tsx`
   - `src/components/ProductGrid.tsx`
   - `src/components/CartDrawer.tsx`

4. **Admin theme configured**:
   - `public/admin/admin-theme.css`
   - Updated `src/payload/payload.config.ts`

## Next Steps for Integration

### 1. Import Tailwind in your main CSS

Create or update `src/app/globals.css`:

```css
@import '../design-system/tokens.css';
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 2. Update your app layout

In `src/app/layout.tsx`, import the global CSS:

```tsx
import './globals.css'
```

### 3. Use the components

Example usage in your pages:

```tsx
import { Nav, ProductGrid, CartDrawer } from '@/components';

export default function HomePage() {
  return (
    <>
      <Nav 
        logo={{ src: '/logo.svg', alt: 'Store' }}
        navigation={[
          { label: 'Products', url: '/products' },
          { label: 'About', url: '/about' }
        ]}
        cartCount={0}
      />
      {/* Your page content */}
    </>
  );
}
```

### 4. Update Payload collections (Optional)

To enhance your Payload collections with additional fields:

1. Open `src/payload/collections/Products.ts`
2. Add fields from `src/design-system/payload-collections-enhanced.json`
3. Key enhancements include:
   - `shortDescription` for brief product overview
   - `specifications` array for tech specs
   - `trustBadges` for trust indicators
   - `compareAtPrice` for sale pricing

### 5. Start the development server

```bash
npm run dev
```

Visit:
- Frontend: http://localhost:3000
- Payload Admin: http://localhost:3000/admin

## File Overview

### Design System Files

```
src/design-system/
├── design-tokens.json              # Master token definitions
├── tokens.css                      # CSS custom properties
├── payload-collections-enhanced.json  # Enhanced schemas
└── README.md                       # Complete documentation
```

### Component Files

```
src/components/
├── Nav.tsx                         # Header navigation
├── ProductCard.tsx                 # Product card with hover
├── ProductGrid.tsx                 # Grid with pagination
├── CartDrawer.tsx                  # Sliding cart drawer
└── index.ts                        # Component exports
```

### Configuration Files

```
tailwind.config.js                  # Tailwind theme config
postcss.config.js                   # PostCSS config
public/admin/admin-theme.css        # Payload admin styling
```

## Brand Guidelines Reminder

### Typography
- **Headlines**: ALL CAPS, 64px, extrabold (800)
- **Small explanation**: Sentence case, regular (400), max 2 lines
- **Body**: 16px, line-height 1.45

### Colors
- Primary CTA: `bg-primary-500` (#36C9F6 - cyan)
- Secondary CTA: `border-primary-700` (#203762 - navy)
- Danger: `bg-accent-400` (#A637FF - magenta)

### Layout
- Left-aligned content blocks
- Max width: 1400px
- 12-column grid with 24px gutters

### Imagery
- Clean, natural, medium contrast
- NO HUMAN FACES
- Product shots, abstract tech shapes, environment

### UI Elements
- Rounded corners: 12px
- Shadows: `shadow-card` for cards, `shadow-elevated` for hover
- Logo visible on every page

## Testing Checklist

Before deploying, verify:

- [ ] Tailwind classes compile correctly
- [ ] Design tokens load in CSS
- [ ] Components render without errors
- [ ] Payload admin theme applies correctly
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Color contrast meets WCAG AA standards
- [ ] All interactive elements have focus states
- [ ] No console errors in browser

## Troubleshooting

### Tailwind classes not working
1. Ensure `globals.css` imports are correct
2. Check `tailwind.config.js` content paths
3. Restart dev server

### Components not found
1. Check import paths use `@/components`
2. Verify TypeScript is configured correctly
3. Check `tsconfig.json` has proper paths

### Admin theme not applying
1. Verify `admin-theme.css` is in `public/admin/`
2. Check Payload config has correct path
3. Clear browser cache and reload

### Heroicons not rendering
1. Verify `@heroicons/react` is installed
2. Check import paths use `/24/outline` or `/24/solid`
3. Ensure React version compatibility

## Production Deployment

### Build for production

```bash
npm run build
```

### Environment variables

Ensure these are set:
- `DATABASE_URI`
- `PAYLOAD_SECRET`
- `PAYLOAD_PUBLIC_SERVER_URL`
- `STRIPE_SECRET_KEY` (if using Stripe)

### Performance optimizations

1. Enable Next.js image optimization
2. Use static generation where possible
3. Implement proper caching strategies
4. Optimize images (WebP format, proper sizing)

## Support & Documentation

- Full design system docs: `src/design-system/README.md`
- Component documentation: See individual component files
- Payload docs: https://payloadcms.com/docs
- Tailwind docs: https://tailwindcss.com/docs

## Version History

- **v1.0.0** (2026-01-03): Initial design system implementation
  - Complete token system (colors, typography, spacing)
  - 4 core components (Nav, ProductCard, ProductGrid, CartDrawer)
  - Payload admin theme
  - Tailwind configuration
  - Enhanced collection schemas

---

**Need Help?**

Check the comprehensive documentation in `src/design-system/README.md` for detailed component usage, API documentation, and examples.
