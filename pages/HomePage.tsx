/// <reference path="../globals.d.ts" />
interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
  onAddToCart: (product: Product) => void;
}

const HomePage = ({ onNavigate, onAddToCart }: HomePageProps) => {
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = PRODUCTS.slice(0, 3);
  const flashSaleProducts = PRODUCTS.slice(3, 6);

  return (
    <>
      <Hero onNavigate={onNavigate} />
      
      {/* Flash Sale Section */}
      <section className="products-section" style={{ background: 'rgba(239, 68, 68, 0.05)', borderTop: '1px solid rgba(239, 68, 68, 0.1)', borderBottom: '1px solid rgba(239, 68, 68, 0.1)' }}>
        <div className="section-header animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <h2 className="section-title" style={{ margin: 0, color: '#ef4444' }}>⚡ FLASH SALE</h2>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className="flash-sale-badge">{String(timeLeft.h).padStart(2, '0')}</span> :
                <span className="flash-sale-badge">{String(timeLeft.m).padStart(2, '0')}</span> :
                <span className="flash-sale-badge">{String(timeLeft.s).padStart(2, '0')}</span>
            </div>
          </div>
          <button className="btn-secondary" onClick={() => onNavigate('products')} style={{ margin: 0, fontSize: '0.9rem' }}>See All Deals</button>
        </div>
        <div className="products-grid">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="products-section">
        <div className="section-header animate-fade-in">
          <h2 className="section-title">Featured Selection</h2>
          <p className="section-subtitle" style={{ color: 'var(--text-muted)' }}>Curated premium tech for your modern lifestyle.</p>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onNavigate={onNavigate} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button className="btn-primary" onClick={() => onNavigate('products')}>Explore All Products</button>
        </div>
      </section>
    </>
  );
};
