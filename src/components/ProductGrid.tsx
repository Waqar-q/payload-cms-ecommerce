'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';

/**
 * Product Grid Component
 * 
 * Features:
 * - Responsive grid (1/2/3/4 columns)
 * - Infinite scroll or "Load More" pagination
 * - Quick add integration
 * 
 * Props:
 * - products: Array<Product>
 * - columns: 2 | 3 | 4 (default: 3)
 * - imageRatio: '4:3' | '1:1'
 * - onQuickAdd?: (product) => void
 * - onLoadMore?: () => void
 * - hasMore?: boolean
 * - isLoading?: boolean
 */

export default function ProductGrid({
  products = [],
  columns = 3,
  imageRatio = '4:3',
  onQuickAdd,
  onLoadMore,
  hasMore = false,
  isLoading = false,
}) {
  const gridColsClass = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns];

  return (
    <div className="space-y-8">
      <div className={`grid ${gridColsClass} gap-6`}>
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            imageRatio={imageRatio}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>

      {/* Load More */}
      {hasMore && onLoadMore && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onLoadMore}
            disabled={isLoading}
            className="px-8 py-3 bg-transparent border-2 border-primary-700 text-primary-700 font-medium rounded-sm hover:bg-primary-700 hover:text-text-100 transition-all duration-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Loading...' : 'Load More'}
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center py-8">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
