/// <reference path="../globals.d.ts" />
interface NavbarProps {
  cartCount: number;
  currentPage: string;
  user: AuthUser | null;
  onNavigate: (page: string) => void;
  onSearch: (query: string) => void;
}

const Navbar = ({ cartCount, currentPage, user, onNavigate, onSearch }: NavbarProps) => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (e: any) => {
    e.preventDefault();
    onSearch(query);
    onNavigate('products');
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
        Aura Tech
      </div>
      
      {!showSearch ? (
        <ul className="nav-links">
          <li><a href="#" className={currentPage === 'home' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
          <li><a href="#" className={currentPage === 'products' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('products'); }}>Products</a></li>
          <li><a href="#" className={currentPage === 'about' ? 'active' : ''} onClick={(e: any) => { e.preventDefault(); onNavigate('about'); }}>About</a></li>
        </ul>
      ) : (
        <form onSubmit={handleSearchSubmit} style={{ flex: 1, maxWidth: '400px', margin: '0 2rem' }}>
          <input 
            autoFocus
            type="text" 
            placeholder="Search products..." 
            value={query}
            onChange={(e: any) => setQuery(e.target.value)}
            onBlur={() => !query && setShowSearch(false)}
            style={{ width: '100%', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '20px', color: 'white', outline: 'none' }}
          />
        </form>
      )}

      <div className="nav-actions">
        <button className={`icon-btn ${showSearch ? 'active' : ''}`} onClick={() => setShowSearch(!showSearch)} aria-label="Search">
          <Search size={20} />
        </button>
        <button className={`icon-btn ${currentPage === 'login' || currentPage === 'profile' ? 'active' : ''}`} onClick={() => onNavigate(user ? 'profile' : 'login')} aria-label="User Profile">
          {user && user.avatar ? (
            <img src={user.avatar} style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid var(--accent-primary)' }} />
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
