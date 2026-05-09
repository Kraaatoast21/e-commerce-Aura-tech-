interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
  onNavigate: (page: string, params?: any) => void;
  searchQuery: string;
}

const ProductsPage = ({ onAddToCart, onNavigate, searchQuery }: ProductsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="products-section animate-fade-in" style={{ minHeight: '80vh' }}>
      <div className="section-header">
        <h2 className="section-title">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
        </h2>
        <p className="section-subtitle">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found.
        </p>
      </div>
      
      <div className="category-filters">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      
      <div className="products-grid">
        {filteredProducts.map((product, index) => (
          <div key={product.id} className="animate-fade-in" style={{ opacity: 0, animationFillMode: 'forwards', height: '100%', animationDelay: `${(index % 3) * 0.1}s` }}>
            <ProductCard product={product} onAddToCart={onAddToCart} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </section>
  );
};
