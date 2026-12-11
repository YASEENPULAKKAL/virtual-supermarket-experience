import { ArrowRight, Minus, Plus, ShoppingBasket, Trash2, X } from 'lucide-react';
import type { Product } from '../data/products';
import ProductArt from './ProductArt';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ShoppingCartProps {
  items: CartItem[];
  count: number;
  subtotal: number;
  onQuantity: (productId: string, quantity: number) => void;
  onClose: () => void;
  onCheckout: () => void;
}

const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export default function ShoppingCart({ items, count, subtotal, onQuantity, onClose, onCheckout }: ShoppingCartProps) {
  return (
    <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="drawer-header">
          <div><span className="drawer-kicker">YOUR LITTLE HAUL</span><h2 id="cart-title">Basket <span>({count})</span></h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close basket"><X size={20} /></button>
        </header>
        <div className="cart-lines">
          {items.length === 0 ? (
            <div className="empty-cart"><span><ShoppingBasket size={30} /></span><h3>Your basket is waiting</h3><p>Wander the aisles and tap something lovely.</p><button className="text-button" onClick={onClose}>Back to the shop <ArrowRight size={15} /></button></div>
          ) : items.map(({ product, quantity }) => (
            <article className="cart-line" key={product.id}>
              <div className="cart-line-art"><ProductArt product={product} compact /></div>
              <div className="cart-line-info">
                <strong>{product.name}</strong><small>{product.size} · {money(product.price)} each</small>
                <div className="cart-line-bottom">
                  <div className="quantity-stepper quantity-stepper--small">
                    <button onClick={() => onQuantity(product.id, quantity - 1)} aria-label={`Decrease ${product.name}`}><Minus size={13} /></button>
                    <span>{quantity}</span>
                    <button onClick={() => onQuantity(product.id, quantity + 1)} aria-label={`Increase ${product.name}`}><Plus size={13} /></button>
                  </div>
                  <b>{money(product.price * quantity)}</b>
                </div>
              </div>
              <button className="remove-line" onClick={() => onQuantity(product.id, 0)} aria-label={`Remove ${product.name}`}><Trash2 size={16} /></button>
            </article>
          ))}
        </div>
        <footer className="cart-footer">
          <div className="cart-subtotal"><span>Subtotal</span><b>{money(subtotal)}</b></div>
          <p>Demo prices are final; no separate tax is added.</p>
          <button className="button button--primary checkout-cta" disabled={count === 0} onClick={onCheckout}>
            Proceed to billing <ArrowRight size={18} />
          </button>
          <span className="cart-footnote">SIMULATED CHECKOUT · NO PAYMENT REQUIRED</span>
        </footer>
      </aside>
    </div>
  );
}
