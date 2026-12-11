import { useCallback, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react';
import { ArrowLeft, ArrowRight, CreditCard, Hand, Minus, Plus, RotateCcw, ShoppingBasket, ZoomIn } from 'lucide-react';
import { categoryZones, products, type Product } from '../data/products';
import ProductArt from './ProductArt';

interface SupermarketSceneProps {
  itemCount: number;
  subtotal: number;
  onSelectProduct: (product: Product) => void;
  onOpenCart: () => void;
  onCheckout: () => void;
  onBack: () => void;
}

interface Camera {
  x: number;
  y: number;
  scale: number;
}

const WORLD_WIDTH = 2010;
const WORLD_HEIGHT = 860;
const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;

function packageDuplicates(product: Product) {
  return [0, 1, 2].map((index) => <ProductArt key={`${product.id}-${index}`} product={product} compact />);
}

export default function SupermarketScene({ itemCount, subtotal, onSelectProduct, onOpenCart, onCheckout, onBack }: SupermarketSceneProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragStart = useRef<{ x: number; y: number; cameraX: number; cameraY: number } | null>(null);
  const pinchStart = useRef<{ distance: number; scale: number } | null>(null);
  const moved = useRef(false);
  const [camera, setCamera] = useState<Camera>({ x: -18, y: -16, scale: 0.94 });

  const productsByCategory = useMemo(() => ({
    grocery: products.filter((product) => product.category === 'Grocery'),
    snacks: products.filter((product) => product.category === 'Snacks' || product.category === 'Beverages'),
    home: products.filter((product) => product.category === 'Household' || product.category === 'Personal care'),
  }), []);

  const zoomAt = useCallback((nextScale: number, anchor?: { x: number; y: number }) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    const center = anchor ?? { x: (rect?.width ?? 0) / 2, y: (rect?.height ?? 0) / 2 };
    setCamera((current) => {
      const scale = Math.min(1.2, Math.max(0.58, nextScale));
      const worldX = (center.x - current.x) / current.scale;
      const worldY = (center.y - current.y) / current.scale;
      return { x: center.x - worldX * scale, y: center.y - worldY * scale, scale };
    });
  }, []);

  const resetCamera = () => setCamera({ x: -18, y: -16, scale: 0.94 });

  const goToZone = (x: number) => {
    const width = viewportRef.current?.clientWidth ?? 900;
    setCamera((current) => ({ ...current, x: width / 2 - x * current.scale - 235 * current.scale }));
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!(event.target instanceof Element && event.target.closest('.shelf-product'))) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const rect = event.currentTarget.getBoundingClientRect();
    pointers.current.set(event.pointerId, { x: event.clientX - rect.left, y: event.clientY - rect.top });
    moved.current = false;
    if (pointers.current.size === 1) {
      dragStart.current = { x: event.clientX, y: event.clientY, cameraX: camera.x, cameraY: camera.y };
    } else if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchStart.current = { distance: Math.hypot(a.x - b.x, a.y - b.y), scale: camera.scale };
      dragStart.current = null;
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointers.current.set(event.pointerId, { x: event.clientX - rect.left, y: event.clientY - rect.top });
    if (pointers.current.size >= 2 && pinchStart.current) {
      const [a, b] = Array.from(pointers.current.values());
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (Math.abs(distance - pinchStart.current.distance) > 4) moved.current = true;
      const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      zoomAt(pinchStart.current.scale * (distance / pinchStart.current.distance), midpoint);
      return;
    }
    if (dragStart.current) {
      const deltaX = event.clientX - dragStart.current.x;
      const deltaY = event.clientY - dragStart.current.y;
      if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) moved.current = true;
      setCamera((current) => ({ ...current, x: dragStart.current!.cameraX + deltaX, y: dragStart.current!.cameraY + deltaY }));
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinchStart.current = null;
    if (pointers.current.size === 0) dragStart.current = null;
  };

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    zoomAt(camera.scale * (event.deltaY < 0 ? 1.08 : 0.92), { x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  const handleProductClick = (product: Product) => {
    if (moved.current) {
      moved.current = false;
      return;
    }
    onSelectProduct(product);
  };

  return (
    <main className="shop-page">
      <header className="shop-topbar">
        <button className="back-button" onClick={onBack} aria-label="Back to entrance"><ArrowLeft size={18} /></button>
        <a className="brand brand--compact" href="#" aria-label="Namma Market"><span className="brand-icon"><ShoppingBasket size={20} /></span><span><strong>Namma</strong><small>MARKET</small></span></a>
        <div className="shop-topbar-center"><span className="live-dot" /> TAKE A STROLL <i>·</i> <b>20 lovely finds</b></div>
        <button className="cart-float" onClick={onOpenCart} aria-label={`Open basket, ${itemCount} items, ${money(subtotal)}`}>
          <ShoppingBasket size={19} /><span className="cart-float-label">Basket</span><span className="cart-count">{itemCount}</span><b>{money(subtotal)}</b>
        </button>
      </header>
      <section className="shop-main">
        <div className="scene-toolbar">
          <div className="aisle-tabs" aria-label="Jump to aisle">
            {categoryZones.map((zone) => <button key={zone.id} onClick={() => goToZone(zone.x)}>{zone.icon} <span>{zone.title.split(' ')[0]}</span></button>)}
          </div>
          <div className="camera-controls">
            <button className="camera-instruction" aria-label="Shop navigation instructions"><Hand size={15} /><span>Drag to explore · pinch to zoom</span></button>
            <div className="zoom-control">
              <button onClick={() => zoomAt(camera.scale - 0.1)} aria-label="Zoom out"><Minus size={15} /></button>
              <span>{Math.round(camera.scale * 100)}%</span>
              <button onClick={() => zoomAt(camera.scale + 0.1)} aria-label="Zoom in"><Plus size={15} /></button>
              <button onClick={resetCamera} aria-label="Reset camera"><RotateCcw size={14} /></button>
            </div>
          </div>
        </div>
        <div
          ref={viewportRef}
          className="scene-viewport"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={onWheel}
          onClickCapture={(event) => { if (moved.current) { event.stopPropagation(); moved.current = false; } }}
          aria-label="Interactive supermarket. Drag to move around, pinch or use the controls to zoom."
        >
          <div className="scene-world" style={{ width: WORLD_WIDTH, height: WORLD_HEIGHT, transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})` }}>
            <div className="scene-back-wall">
              <div className="scene-ceiling"><i /><i /><i /><i /><i /><i /></div>
              <div className="scene-signboard"><ShoppingBasket size={30} /><span><b>Namma Market</b><small>FRESH FINDS. FRIENDLY FACES.</small></span><i>OPEN</i></div>
              <div className="scene-window-glow" />
            </div>
            <div className="scene-floor">
              <div className="floor-tiles" />
              <div className="floor-runner"><span>WELCOME IN</span><i>✳</i></div>
              <div className="plant-pot plant-pot--one">🌿</div><div className="plant-pot plant-pot--two">🪴</div>
              {categoryZones.map((zone) => {
                const zoneProducts = productsByCategory[zone.id];
                const rowOne = zoneProducts.slice(0, 4);
                const rowTwo = zoneProducts.slice(4);
                return (
                  <section className={`rack rack--${zone.id}`} style={{ left: zone.x }} key={zone.id} aria-label={zone.title}>
                    <div className="rack-title"><span>{zone.icon}</span><div><b>{zone.title}</b><small>{zone.subtitle}</small></div><i>✳</i></div>
                    <div className="rack-top"><span className="rack-light" /><span className="rack-light" /></div>
                    <div className="rack-body">
                      <div className="rack-row rack-row--first">
                        {rowOne.map((product) => (
                          <button key={product.id} className="shelf-product" onClick={() => handleProductClick(product)} aria-label={`${product.name}, ₹${product.price}, ${product.size}`}>
                            <span className="product-cluster">{packageDuplicates(product)}</span>
                            <span className="product-tag"><b>{product.shortName}</b><strong>{money(product.price)}</strong></span>
                          </button>
                        ))}
                      </div>
                      <div className="rack-shelf"><i /><i /><i /><i /><i /></div>
                      <div className="rack-row rack-row--second">
                        {rowTwo.map((product) => (
                          <button key={product.id} className="shelf-product" onClick={() => handleProductClick(product)} aria-label={`${product.name}, ₹${product.price}, ${product.size}`}>
                            <span className="product-cluster">{packageDuplicates(product)}</span>
                            <span className="product-tag"><b>{product.shortName}</b><strong>{money(product.price)}</strong></span>
                          </button>
                        ))}
                      </div>
                      <div className="rack-shelf rack-shelf--base"><i /><i /><i /><i /><i /></div>
                    </div>
                    <div className="rack-kickplate"><span>GOOD THINGS, RIGHT THIS WAY</span><b>NAMMA</b></div>
                  </section>
                );
              })}
              <div className="shopping-basket-prop"><ShoppingBasket size={28} /><span>Your basket</span></div>
              <div className="checkout-sign"><CreditCard size={22} /><span>CHECKOUT<small>Billing this way →</small></span></div>
            </div>
          </div>
        </div>
        <div className="shop-bottom-bar">
          <div className="shop-floor-hint"><span className="hint-pulse"><ZoomIn size={15} /></span><span><b>Take your time.</b> The shelves stay full, always.</span></div>
          <button className="button button--primary billing-button" onClick={onCheckout}><CreditCard size={17} /> Go to billing <ArrowRight size={17} /></button>
        </div>
      </section>
    </main>
  );
}
