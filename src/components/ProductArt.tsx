import type { CSSProperties } from 'react';
import type { Product } from '../data/products';

interface ProductArtProps {
  product: Product;
  compact?: boolean;
}

export default function ProductArt({ product, compact = false }: ProductArtProps) {
  return (
    <span className={`product-art product-art--${product.shape}${compact ? ' product-art--compact' : ''}`} style={{ '--pack': product.color, '--pack-accent': product.accent } as CSSProperties} aria-hidden="true">
      <span className="pack-shine" />
      <span className="pack-label">
        <span className="pack-brand">NAMMA</span>
        <span className="pack-mark">{product.shape === 'bottle' ? '✦' : product.category === 'Grocery' ? '❋' : '✿'}</span>
        <span className="pack-name">{product.shortName}</span>
      </span>
    </span>
  );
}
