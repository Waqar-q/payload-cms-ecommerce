# Design System Implementation Guide

## Overview
This design system implements a clean, premium, trustworthy, future-ready tech brand for the Payload CMS e-commerce starter. All components follow strict brand guidelines with left-aligned layouts, ALL CAPS headlines, and structured UI elements.

## Brand Guidelines

### Visual Rules
- **Headlines**: ALL CAPS, heavy weight (800), letter-spacing +1.2px
- **Layout**: Mostly left-aligned content blocks
- **Imagery**: Clean, natural, medium contrast, NO HUMAN FACES
- **UI Elements**: Structured boxes with 12px radius, soft shadows
- **Logo**: Present on every page (header + footer)

### Color Tokens
- `--bg-900`: #050505 (page background)
- `--primary-500`: #36C9F6 (cyan - primary CTA)
- `--primary-700`: #203762 (navy accent)
- `--accent-600`: #491078 (deep purple)
- `--accent-400`: #A637FF (magenta)
- `--surface-100`: #0E0E0E (card backgrounds)
- `--muted-300`: #A8B0C8 (subtext)
- `--text-100`: #FFFFFF (primary text)

## Files Structure

```
src/
├── design-system/
│   ├── design-tokens.json          # Complete token definitions
│   ├── tokens.css                  # CSS custom properties
│   └── payload-collections-enhanced.json  # Enhanced Payload schemas
├── components/
│   ├── Nav.tsx                     # Navigation component
│   ├── ProductCard.tsx             # Product card component
│   ├── ProductGrid.tsx             # Product grid with pagination
│   └── CartDrawer.tsx              # Shopping cart drawer
public/
└── admin/
    └── admin-theme.css             # Payload admin UI customization
tailwind.config.js                  # Tailwind theme configuration
postcss.config.js                   # PostCSS configuration
```

## Installation & Setup

### 1. Import Design Tokens

The design tokens are available in three formats:

- **JSON**: `src/design-system/design-tokens.json`
- **CSS**: `src/design-system/tokens.css`
- **Tailwind**: `tailwind.config.js`

### 2. Import CSS Tokens in Your App

Add to your main CSS file or app layout:

```css
@import '../design-system/tokens.css';
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Configure Payload Admin Theme

Update your `payload.config.ts`:

```typescript
import { buildConfig } from 'payload/config';

export default buildConfig({
  // ... other config
  admin: {
    css: '/admin/admin-theme.css',
    meta: {
      titleSuffix: '- Your Store Admin',
    },
  },
});
```

## Component Usage

### Nav Component

```tsx
import Nav from '@/components/Nav';

<Nav 
  logo={{ src: '/logo.svg', alt: 'Store Logo' }}
  navigation={[
    { label: 'Products', url: '/products' },
    { label: 'Categories', url: '/categories' },
    { label: 'About', url: '/about' },
  ]}
  cartCount={3}
/>
```

### ProductCard Component

```tsx
import ProductCard from '@/components/ProductCard';

<ProductCard 
  product={{
    slug: 'product-1',
    title: 'Premium Product',
    sku: 'SKU-001',
    price: 99.99,
    compareAtPrice: 129.99,
    images: [{ image: '/product.jpg', alt: 'Product' }],
    badges: ['New', 'Sale']
  }}
  imageRatio="4:3"
  onQuickAdd={(product) => console.log('Add to cart', product)}
/>
```

### ProductGrid Component

```tsx
import ProductGrid from '@/components/ProductGrid';

<ProductGrid 
  products={productArray}
  columns={3}
  imageRatio="4:3"
  onQuickAdd={handleQuickAdd}
  onLoadMore={loadMoreProducts}
  hasMore={true}
  isLoading={false}
/>
```

### CartDrawer Component

```tsx
import CartDrawer from '@/components/CartDrawer';

<CartDrawer 
  isOpen={isCartOpen}
  onClose={() => setIsCartOpen(false)}
  cartItems={cartItems}
  onUpdateQuantity={handleUpdateQty}
  onRemoveItem={handleRemove}
  subtotal={199.99}
/>
```

## Typography Scale

- **H1 (Headline)**: 64px, extrabold (800), uppercase, letter-spacing: 0.075em
- **H2**: 40px, bold (700)
- **H3**: 28px, bold (700)
- **Body**: 16px, regular (400), line-height: 1.45
- **Small**: 14px, regular (400)

## Spacing Scale

Use consistent spacing tokens:
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 20px
- `space-6`: 24px
- `space-7`: 32px
- `space-8`: 48px
- `space-9`: 64px

## Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## Accessibility

All components meet WCAG AA standards:
- Text contrast ratio: 4.5:1 minimum
- Focus rings: 2px solid with shadow-focus
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Screen reader friendly

## Micro-Interactions

- **Button hover**: scale(1.03), 150ms ease-out
- **Card hover**: translateY(-6px), 220ms ease-out
- **Drawer/Modal**: 300ms ease-out slide/fade

## Content Writing Rules

### Headlines
- ALL CAPS, max 6-8 words
- Example: "AUTOMATE YOUR WORKFLOW"
- Always followed by small explanation (1-2 sentences, sentence case)

### CTAs
- **Primary**: Solid cyan background (`--primary-500`)
- **Secondary**: Transparent with navy border (`--primary-700`)
- **Danger**: Magenta (`--accent-400`) - use sparingly

## Enhanced Payload Collections

The `payload-collections-enhanced.json` file contains enhanced field definitions for:

### Products Collection
Enhanced fields include:
- `shortDescription`: Brief overview (richText, max 3 blocks)
- `specifications`: Array of technical specs
- `trustBadges`: Array of trust indicators
- `variants`: Full variant support with options
- `compareAtPrice`: Sale price comparison
- Enhanced SEO fields

### Integration Steps

1. Open your existing `src/payload/collections/Products.ts`
2. Add the enhanced fields from `payload-collections-enhanced.json`
3. Ensure proper typing and validation
4. Test in Payload admin panel

## Figma Integration

### Recommended Figma Structure
```
📄 Cover
📄 Design System (Colors, Typography, Spacing, Shadows)
📄 Components (Buttons, Cards, Forms, Navigation)
📄 Templates (Homepage, PLP, PDP, Checkout)
📄 Pages (High-fidelity designs)
📄 Assets (Logos, Icons, Images)
📄 Prototype (Interactive flows)
```

### Component Naming Convention
Format: `[Category]/[Component]/[Variant]/[State]`

Example:
- `Button/Primary/Default`
- `Button/Primary/Hover`
- `Card/Product/Hover`

## SEO Meta Templates

Use this pattern for product pages:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await fetchProduct(params.slug);
  
  return {
    title: `${product.title} — Store Name | Buy Now`,
    description: product.seo?.metaDescription,
    openGraph: {
      title: product.title.toUpperCase(), // ALL CAPS for OG
      images: [product.seo?.ogImage || product.images[0]],
    },
  };
}
```

## QA Checklist

Before launch, verify:
- [ ] All screens use exact color tokens
- [ ] All H1s are ALL CAPS with explanatory text
- [ ] No human faces in imagery
- [ ] Logo visible in header and footer
- [ ] Payload admin themed correctly
- [ ] Contrast meets WCAG AA standards
- [ ] All interactive elements keyboard accessible
- [ ] Product workflow tested (add to cart → checkout)

## Support

For questions or issues:
1. Check this README
2. Review component prop documentation
3. Inspect design-tokens.json for token values
4. Review Payload collection schemas

---

**Version**: 1.0.0  
**Last Updated**: 2026-01-03  
**Maintainer**: Design System Team
