/// <reference path="../globals.d.ts" />
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [added, setAdded] = useState<boolean>(false);

  const handleAdd = () => {
    setAdded(true);
    onAddToCart(product);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-category">{product.category}</div>
      <h3 className="product-title">{product.title}</h3>
      <div className="product-rating">
        <Star className="star-icon" />
        <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
      </div>
      <div className="product-footer">
        <div className="product-price">${product.price.toFixed(2)}</div>
        <button 
          className={`add-to-cart-btn ${added ? 'added-to-cart' : ''}`}
          onClick={handleAdd}
          aria-label="Add to cart"
        >
          {added ? <Check size={20} /> : <Plus size={20} />}
        </button>
      </div>
    </div>
  );
};
