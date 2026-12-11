import { useState } from 'react';
import { Check } from 'lucide-react';
import CheckoutCounter from './components/CheckoutCounter';
import ProductDetails from './components/ProductDetails';
import ShoppingCart from './components/ShoppingCart';
import SupermarketScene from './components/SupermarketScene';
import WelcomeScreen from './components/WelcomeScreen';
import { useCart } from './hooks/useCart';
import type { Product } from './data/products';

type Screen = 'welcome' | 'shop' | 'checkout';

export default function App() {
  const cart = useCart();
  const [screen, setScreen] = useState<Screen>('welcome');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [noticeId, setNoticeId] = useState(0);

  const addToCart = (product: Product, quantity: number) => {
    cart.add(product.id, quantity);
    setSelectedProduct(null);
    setNotice(`${quantity} × ${product.shortName} added to your basket`);
    setNoticeId((id) => id + 1);
    window.setTimeout(() => setNotice(''), 2400);
  };

  const goToCheckout = () => {
    setCartOpen(false);
    setSelectedProduct(null);
    setScreen('checkout');
  };

  const startNewSession = () => {
    cart.clear();
    setSelectedProduct(null);
    setCartOpen(false);
    setScreen('welcome');
  };

  if (screen === 'welcome') return <WelcomeScreen onEnter={() => setScreen('shop')} />;
  if (screen === 'checkout') {
    return <CheckoutCounter items={cart.items} subtotal={cart.subtotal} onBack={() => setScreen('shop')} onContinue={() => setScreen('shop')} onNewSession={startNewSession} />;
  }

  return (
    <>
      <SupermarketScene
        itemCount={cart.quantity}
        subtotal={cart.subtotal}
        onSelectProduct={setSelectedProduct}
        onOpenCart={() => setCartOpen(true)}
        onCheckout={goToCheckout}
        onBack={() => setScreen('welcome')}
      />
      {selectedProduct && <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />}
      {cartOpen && <ShoppingCart items={cart.items} count={cart.quantity} subtotal={cart.subtotal} onQuantity={cart.setItemQuantity} onClose={() => setCartOpen(false)} onCheckout={goToCheckout} />}
      {notice && <div className="toast" key={noticeId} role="status" aria-live="polite"><span><Check size={14} /></span>{notice}</div>}
    </>
  );
}
