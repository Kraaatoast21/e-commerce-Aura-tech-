/// <reference path="../globals.d.ts" />
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onNavigate: (page: string, params?: any) => void;
}

const ProductCard = ({ product, onAddToCart, onNavigate }: ProductCardProps) => {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div className="product-card animate-fade-in" onClick={() => onNavigate('product-detail', product)}>
      {discount > 0 && <div className="discount-badge">-{discount}%</div>}
      
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-title">{product.title}</h3>
        
        <div className="product-rating">
          <Star size={16} className="star-icon" />
          <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
        </div>
        
        <div className="product-footer">
          <div className="price-container">
            <div className="product-price">${product.price.toFixed(2)}</div>
            {product.oldPrice && <div style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.85rem' }}>${product.oldPrice.toFixed(2)}</div>}
          </div>
          <button 
            className="add-to-cart-btn"
            onClick={(e: any) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
