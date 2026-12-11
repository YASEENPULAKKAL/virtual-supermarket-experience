import { useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';

export interface CartLine {
  productId: string;
  quantity: number;
}

const STORAGE_KEY = 'namma-market-cart';

function readCart(): CartLine[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine => (
      typeof line?.productId === 'string'
      && products.some((product) => product.id === line.productId)
      && Number.isInteger(line.quantity)
      && line.quantity > 0
    ));
  } catch {
    return [];
  }
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const items = useMemo(() => lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  }), [lines]);
  const quantity = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  function add(productId: string, count = 1) {
    setLines((current) => {
      const existing = current.find((line) => line.productId === productId);
      return existing
        ? current.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + count } : line)
        : [...current, { productId, quantity: count }];
    });
  }

  function setItemQuantity(productId: string, count: number) {
    setLines((current) => count <= 0
      ? current.filter((line) => line.productId !== productId)
      : current.map((line) => line.productId === productId ? { ...line, quantity: count } : line));
  }

  function clear() {
    setLines([]);
  }

  return { lines, items, quantity, subtotal, add, setItemQuantity, clear };
}
