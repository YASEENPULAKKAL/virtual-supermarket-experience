import { ArrowDownRight, ArrowRight, ShoppingBasket, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export default function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  return (
    <main className="welcome-screen">
      <div className="welcome-topline">
        <a className="brand brand--welcome" href="#" aria-label="Namma Market home">
          <span className="brand-icon"><ShoppingBasket size={24} strokeWidth={2.2} /></span>
          <span><strong>Namma</strong><small>NEIGHBOURHOOD MARKET</small></span>
        </a>
        <span className="open-pill"><i /> OPEN TODAY <b>·</b> 8 AM – 10 PM</span>
      </div>
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="eyebrow"><Sparkles size={14} /> YOUR NEIGHBOURHOOD, VIRTUALLY</span>
          <h1>A little market<br />with a lot of <em>heart.</em></h1>
          <p>Take a stroll down our aisles. Pick up the everyday things you love, one tap at a time.</p>
          <button className="button button--primary button--enter" onClick={onEnter}>
            Step inside <ArrowRight size={18} />
          </button>
          <div className="welcome-hint"><ArrowDownRight size={15} /> Drag to explore the shop. Tap a product to pick it up.</div>
        </div>
        <div className="storefront" aria-label="Illustration of the Namma Market entrance">
          <div className="storefront-glow" />
          <div className="storefront-roof"><span /><span /><span /></div>
          <div className="storefront-sign">
            <ShoppingBasket size={35} strokeWidth={2.1} />
            <span><b>Namma Market</b><small>FRESH FINDS. FRIENDLY FACES.</small></span>
          </div>
          <div className="storefront-awning"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="storefront-window">
            <div className="window-lights"><i /><i /><i /></div>
            <div className="window-shelf window-shelf--one"><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="window-shelf window-shelf--two"><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="door"><span>COME ON IN</span><i /></div>
            <div className="welcome-plant welcome-plant--left">🌿</div>
            <div className="welcome-plant welcome-plant--right">🪴</div>
          </div>
          <div className="storefront-step" />
          <div className="storefront-caption"><span>01</span> THE ENTRANCE <b>✳</b></div>
        </div>
      </section>
      <footer className="welcome-footer">
        <span>Small shop. Big neighbourhood energy.</span>
        <span><i /> A PLAYFUL SHOPPING EXPERIENCE</span>
      </footer>
    </main>
  );
}
