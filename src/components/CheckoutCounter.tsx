import { useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Check, Download, Printer, RotateCcw, ShoppingBasket, Sparkles } from 'lucide-react';
import type { CartItem } from './ShoppingCart';
import ProductArt from './ProductArt';

interface CheckoutCounterProps {
  items: CartItem[];
  subtotal: number;
  onContinue: () => void;
  onNewSession: () => void;
  onBack: () => void;
}

const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export default function CheckoutCounter({ items, subtotal, onContinue, onNewSession, onBack }: CheckoutCounterProps) {
  const [billReady, setBillReady] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [pdfError, setPdfError] = useState(false);

  const generateBill = () => {
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      setBillReady(true);
    }, 1400);
  };

  const printBill = () => window.print();

  const downloadBill = async () => {
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ unit: 'mm', format: [80, Math.max(150, 100 + items.length * 12)] });
      let y = 16;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('NAMMA MARKET', 40, y, { align: 'center' });
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text('FRESH FINDS. FRIENDLY FACES.', 40, y, { align: 'center' });
      y += 9;
      doc.setDrawColor(120);
      doc.line(8, y, 72, y);
      y += 7;
      doc.setFont('helvetica', 'bold');
      doc.text('SIMULATED RECEIPT', 8, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.text(new Date().toLocaleString('en-IN'), 8, y);
      y += 8;
      items.forEach(({ product, quantity }) => {
        doc.text(product.name, 8, y);
        doc.text(`${quantity} x ${money(product.price)}  ${money(product.price * quantity)}`, 8, y + 4);
        y += 11;
      });
      doc.line(8, y, 72, y);
      y += 8;
      doc.setFont('helvetica', 'bold');
      doc.text('DEMO TOTAL', 8, y);
      doc.text(money(subtotal), 72, y, { align: 'right' });
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text('Not an official tax invoice. No payment taken.', 40, y, { align: 'center' });
      doc.text('Thank you for shopping local!', 40, y + 5, { align: 'center' });
      doc.save('namma-market-receipt.pdf');
      setPdfError(false);
    } catch {
      setPdfError(true);
    }
  };

  return (
    <main className="checkout-page">
      <header className="checkout-topbar">
        <button className="back-button" onClick={onBack}><ArrowLeft size={18} /><span>Back to shop</span></button>
        <a className="brand brand--compact" href="#" aria-label="Namma Market"><span className="brand-icon"><ShoppingBasket size={20} /></span><span><strong>Namma</strong><small>MARKET</small></span></a>
        <span className="checkout-top-note"><i /> FRIENDLY CHECKOUT</span>
      </header>
      <section className="checkout-content">
        <div className="checkout-heading">
          <span className="eyebrow"><Sparkles size={14} /> THE LAST STOP</span>
          <h1>All checked out.<br /><em>Almost.</em></h1>
          <p>Set your lovely finds on the counter. We’ll do a little pretend scanning and make you a keepsake receipt.</p>
        </div>
        <div className="checkout-layout">
          <section className={`counter-scene${scanning ? ' counter-scene--scanning' : ''}`} aria-label="Simulated supermarket checkout counter">
            <div className="counter-wall"><div className="counter-wall-sign"><span><ShoppingBasket size={18} /></span>NAMMA <small>CHECKOUT / BILLING</small></div><i className="counter-light" /><i className="counter-light counter-light--two" /></div>
            <div className="counter-shelf">
              <div className="conveyor"><div className="conveyor-lines" /><span className="scanner-light" /></div>
              <div className="counter-items">
                {items.slice(0, 4).map(({ product }, index) => <div key={product.id} className="counter-product" style={{ '--counter-order': index } as CSSProperties}><ProductArt product={product} compact /></div>)}
                {items.length === 0 && <span className="counter-empty">A clean counter, ready for your picks</span>}
              </div>
              <div className="counter-front"><b>NAMMA MARKET</b><span>THANK YOU FOR SHOPPING LOCAL</span><i>✳</i></div>
            </div>
            <div className="checkout-counter-foot"><span>1 · PLACE YOUR ITEMS</span><i /> <span>2 · GET YOUR RECEIPT</span></div>
          </section>
          <aside className="receipt-card">
            <div className="receipt-top"><span className="receipt-icon"><ShoppingBasket size={19} /></span><div><b>NAMMA MARKET</b><small>FRESH FINDS. FRIENDLY FACES.</small></div><span className="receipt-mini">DEMO<br />BILL</span></div>
            <div className="receipt-rule" />
            <div className="receipt-meta"><span>YOUR LITTLE HAUL</span><span>{new Date().toLocaleDateString('en-IN')}</span></div>
            <div className={`receipt-items${billReady ? ' receipt-items--ready' : ''}`}>
              {items.length === 0 ? <p className="receipt-empty">Your basket is empty. Head back to the shop to pick a few things.</p> : items.map(({ product, quantity }) => (
                <div className="receipt-line" key={product.id}>
                  <div><b>{product.name}</b><small>{product.size} · {quantity} × {money(product.price)}</small></div><strong>{money(product.price * quantity)}</strong>
                </div>
              ))}
            </div>
            <div className="receipt-rule receipt-rule--dashed" />
            <div className="receipt-total"><span>DEMO TOTAL</span><strong>{money(subtotal)}</strong></div>
            <p className="receipt-disclaimer">Demo prices are final; no separate tax added.<br />This is not an official tax invoice. No payment is taken.</p>
            {!billReady ? (
              <button className="button button--primary generate-button" disabled={items.length === 0 || scanning} onClick={generateBill}>
                {scanning ? <><span className="scan-spinner" /> Scanning your goodies…</> : <><Sparkles size={17} /> {items.length ? 'Generate my demo bill' : 'Basket is empty'}</>}
              </button>
            ) : (
              <div className="bill-actions">
                <div className="bill-success"><span><Check size={15} /></span> Your keepsake receipt is ready</div>
                <div className="receipt-buttons"><button onClick={printBill}><Printer size={16} /> Print</button><button onClick={downloadBill}><Download size={16} /> Save PDF</button></div>
                {pdfError && <p className="pdf-error" role="alert">Couldn’t save the PDF. Please use Print Bill instead.</p>}
                <button className="button button--primary continue-button" onClick={onContinue}>One more wander <ArrowRight size={16} /></button>
                <button className="new-session-button" onClick={onNewSession}><RotateCcw size={14} /> Start a fresh shop</button>
              </div>
            )}
            <div className="receipt-bottom"><span>HAVE A LOVELY DAY</span><i>✳</i><span>SEE YOU SOON</span></div>
          </aside>
        </div>
      </section>
    </main>
  );
}
