/// <reference path="../globals.d.ts" />
interface NavbarProps {
  cartCount: number;
  currentPage: string;
  user: AuthUser | null;
  onNavigate: (page: string, params?: any) => void;
  onSearch: (query: string) => void;
}

const Navbar = ({ cartCount, currentPage, user, onNavigate, onSearch }: NavbarProps) => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (e: any) => {
    e.preventDefault();
    onSearch(query);
    onNavigate('products');
    setShowSearch(false);
  };

  const suggestions = query ? PRODUCTS.filter(p => p.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : [];

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d946ef" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="url(#gradient)" stroke="none" />
        </svg>
        <span>AURA</span>
      </div>
      
      {!showSearch ? (
        <ul className="nav-links">
          <li><a href="#" className={currentPage === 'home' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
          <li><a href="#" className={currentPage === 'products' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('products'); }}>Products</a></li>
          <li><a href="#" className={currentPage === 'about' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('about'); }}>About</a></li>
        </ul>
      ) : (
        <div style={{ flex: 1, maxWidth: '500px', margin: '0 2rem', position: 'relative' }}>
          <form onSubmit={handleSearchSubmit}>
            <input 
              autoFocus
              type="text" 
              placeholder="Search premium tech..." 
              value={query}
              onChange={(e: any) => setQuery(e.target.value)}
              onBlur={() => setTimeout(() => !query && setShowSearch(false), 200)}
              style={{ width: '100%', padding: '0.7rem 1.2rem', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-color)', borderRadius: '16px', color: 'white', outline: 'none' }}
            />
          </form>
          {suggestions.length > 0 && (
            <div className="glass-panel" style={{ position: 'absolute', top: '120%', left: 0, right: 0, zIndex: 1000, padding: '0.5rem', overflow: 'hidden' }}>
              {suggestions.map(p => (
                <div 
                  key={p.id} 
                  className="search-suggestion-item"
                  onClick={() => { onSearch(p.title); onNavigate('product-detail', p); setQuery(''); setShowSearch(false); }}
                  style={{ padding: '0.8rem 1rem', cursor: 'pointer', borderRadius: '12px', display: 'flex', gap: '1rem', alignItems: 'center', transition: '0.2s' }}
                >
                  <img src={p.image} style={{ width: '32px', height: '32px', objectFit: 'contain', background: 'white', borderRadius: '6px' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{p.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="nav-actions">
        <button className={`icon-btn ${showSearch ? 'active' : ''}`} onClick={() => setShowSearch(!showSearch)} aria-label="Search">
          <Search size={20} />
        </button>
        <button className={`icon-btn ${currentPage === 'login' || currentPage === 'profile' ? 'active' : ''}`} onClick={() => onNavigate(user ? 'profile' : 'login')} aria-label="User Profile">
          {user && user.avatar ? (
            <img src={user.avatar} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '2px solid var(--accent-primary)' }} />
          ) : (
            <User size={20} />
          )}
        </button>
        <button className={`icon-btn ${currentPage === 'cart' ? 'active' : ''}`} aria-label="Shopping Cart" onClick={() => onNavigate('cart')}>
          <ShoppingCart size={20} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
};
