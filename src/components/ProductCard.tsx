'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlusIcon } from '@heroicons/react/24/outline';

/**
 * Product Card Component
 * 
 * Features:
 * - Structured box with soft shadow
 * - Image (4:3 or 1:1 ratio)
 * - Title, meta (muted), price (bold)
 * - Badge area (sale/new)
 * - Hover: elevate + show quick-add CTA
 * 
 * Props:
 * - product: { slug, title, sku, price, compareAtPrice?, images, badges? }
 * - imageRatio: '4:3' | '1:1' (default: '4:3')
 * - onQuickAdd?: (product) => void
 */

export default function ProductCard({ product, imageRatio = '4:3', onQuickAdd }) {
  const [isHovered, setIsHovered] = useState(false);

  const aspectRatioClass = imageRatio === '1:1' ? 'aspect-square' : 'aspect-[4/3]';
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div
      className="group relative bg-surface-100 rounded-base shadow-card hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-base overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Image */}
        <div className={`relative ${aspectRatioClass} bg-surface-200 overflow-hidden`}>
          <Image
            src={product.images[0]?.image || '/placeholder.jpg'}
            alt={product.images[0]?.alt || product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
          
          {/* Badges */}
          {product.badges && product.badges.length > 0 && (
            <div className="absolute top-3 left-3 space-y-2">
              {product.badges.map((badge, i) => (
                <span
                  key={i}
                  className="block px-3 py-1 text-xs font-semibold uppercase bg-accent-400 text-text-100 rounded-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          {/* Quick Add Overlay */}
          {onQuickAdd && (
            <div
              className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-bg-900/90 to-transparent transition-opacity duration-base ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onQuickAdd(product);
                }}
                className="w-full py-2 bg-primary-500 text-text-100 font-medium rounded-sm hover:bg-primary-600 transition-colors duration-fast flex items-center justify-center space-x-2"
                aria-label={`Quick add ${product.title} to cart`}
              >
                <PlusIcon className="w-4 h-4" />
                <span>Quick Add</span>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <h3 className="text-base font-medium text-text-100 line-clamp-2 group-hover:text-primary-500 transition-colors duration-fast">
            {product.title}
          </h3>
          
          <p className="text-xs text-muted-300">SKU: {product.sku}</p>
          
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-text-100">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-400 line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
