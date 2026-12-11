import { Minus, Plus, ShoppingBasket, X } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../data/products';
import ProductArt from './ProductArt';

interface ProductDetailsProps {
  product: Product;
  onClose: () => void;
  onAdd: (product: Product, quantity: number) => void;
}

export default function ProductDetails({ product, onClose, onAdd }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-name">
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close product details"><X size={20} /></button>
        <div className="detail-art"><ProductArt product={product} /></div>
        <div className="detail-copy">
          <span className="detail-category">{product.category} <i /> {product.size}</span>
          <h2 id="product-name">{product.name}</h2>
          <p className="detail-description">A lovely everyday pick from your neighbourhood market. Always fresh on our shelves.</p>
          <div className="detail-price">₹{product.price}<small> / {product.size}</small></div>
          <div className="detail-actions">
            <div className="quantity-stepper" aria-label="Quantity">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button className="button button--primary add-button" onClick={() => onAdd(product, quantity)}>
              <ShoppingBasket size={18} /> Add to basket <span>₹{product.price * quantity}</span>
            </button>
          </div>
          <small className="shelf-note">Plenty more on the shelf — your picks stay stocked.</small>
        </div>
      </section>
    </div>
  );
}
