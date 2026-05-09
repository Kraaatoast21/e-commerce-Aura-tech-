/// <reference path="../globals.d.ts" />
interface HomePageProps {
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product) => void;
}

const HomePage = ({ onNavigate, onAddToCart }: HomePageProps) => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <>
      <Hero onNavigate={onNavigate} />
      <section className="products-section">
        <div className="section-header animate-fade-in delay-200" style={{ opacity: 0, animationFillMode: 'forwards' }}>
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Handpicked premium tech to elevate your setup.</p>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product, index) => (
            <div key={product.id} className={`animate-fade-in delay-${(index % 3 + 1) * 100}`} style={{ opacity: 0, animationFillMode: 'forwards', height: '100%' }}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn-secondary" onClick={() => onNavigate('products')} style={{ margin: 0 }}>View All Products</button>
        </div>
      </section>
    </>
  );
};
