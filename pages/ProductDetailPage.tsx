/// <reference path="../globals.d.ts" />
interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product, color?: string, size?: string) => void;
  onNavigate: (page: string, params?: any) => void;
}

const ProductDetailPage = ({ product, onAddToCart, onNavigate }: ProductDetailPageProps) => {
  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : '');
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : '');
  const [activeImg, setActiveImg] = useState(product.image);

  const gallery = product.gallery || [product.image];

  const handleBuyNow = () => {
    onAddToCart(product, selectedColor, selectedSize);
    onNavigate('cart');
  };

  return (
    <section className="products-section animate-fade-in" style={{ padding: '4rem 5%' }}>
      <div className="product-detail-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {gallery.map((img, i) => (
                <div 
                    key={i} 
                    className="glass-panel" 
                    onClick={() => setActiveImg(img)}
                    style={{ 
                        width: '80px', height: '80px', padding: '0.5rem', cursor: 'pointer', 
                        border: activeImg === img ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                        background: 'white'
                    }}
                >
                    <img src={img} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
             ))}
           </div>
           <div className="glass-panel zoom-container" style={{ flex: 1, padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', height: '500px' }}>
             <img src={activeImg} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
           </div>
        </div>

        <div>
          <button className="icon-btn" onClick={() => window.history.back()} style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
            <X size={18} /> Back
          </button>
          
          <div className="product-category" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{product.category}</div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: '1.1' }}>{product.title}</h1>
          
          <div className="product-rating" style={{ marginBottom: '2rem' }}>
            <Star className="star-icon" />
            <span className="rating-text" style={{ fontSize: '1.1rem' }}>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div className="product-price" style={{ fontSize: '2.5rem', color: 'var(--accent-primary)' }}>${product.price.toFixed(2)}</div>
            {product.oldPrice && (
                <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>${product.oldPrice.toFixed(2)}</div>
            )}
          </div>
          
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
            {product.description || "Premium quality technology designed for modern living."}
          </p>

          {product.colors && product.colors.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Color: {selectedColor}</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {product.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{ 
                      padding: '0.8rem 1.5rem', 
                      borderRadius: '8px', 
                      border: '1px solid',
                      borderColor: selectedColor === color ? 'var(--accent-primary)' : 'var(--border-color)',
                      background: selectedColor === color ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                      color: selectedColor === color ? 'var(--accent-primary)' : 'white',
                      cursor: 'pointer'
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
            <button 
              className="btn-secondary" 
              style={{ flex: 1, padding: '1.2rem' }}
              onClick={() => onAddToCart(product, selectedColor, selectedSize)}
            >
              Add to Cart
            </button>
            <button 
              className="btn-primary" 
              style={{ flex: 1.5, padding: '1.2rem' }}
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '5rem auto 0' }}>
         <div className="glass-panel" style={{ padding: '3rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', marginBottom: '2rem', display: 'flex', gap: '3rem' }}>
                <button style={{ padding: '1rem 0', background: 'none', border: 'none', borderBottom: '2px solid var(--accent-primary)', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>Specifications</button>
                <button style={{ padding: '1rem 0', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>Reviews ({product.reviews})</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {product.specs ? Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                        <span style={{ color: 'var(--text-muted)' }}>{key}</span>
                        <span style={{ fontWeight: 'bold' }}>{value}</span>
                    </div>
                )) : (
                    <p style={{ color: 'var(--text-muted)' }}>No specifications available.</p>
                )}
            </div>
         </div>
      </div>
    </section>
  );
};
