/// <reference path="globals.d.ts" />
const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Aura Pro Wireless Headphones",
    category: "Audio",
    price: 349.99,
    rating: 4.9,
    reviews: 128,
    image: "assets/product_headphones_1778293281493.png"
  },
  {
    id: 2,
    title: "Quantum Smart Watch Series X",
    category: "Wearables",
    price: 299.00,
    rating: 4.8,
    reviews: 84,
    image: "assets/product_watch_1778293432340.png"
  },
  {
    id: 3,
    title: "Nexus Mechanical Keyboard",
    category: "Accessories",
    price: 189.50,
    rating: 4.7,
    reviews: 56,
    image: "assets/product_keyboard_1778293519720.png"
  },
  {
    id: 4,
    title: "Aura Studio Condenser Mic",
    category: "Audio",
    price: 129.00,
    rating: 4.6,
    reviews: 42,
    image: "assets/product_headphones_1778293281493.png"
  },
  {
    id: 5,
    title: "Zenith VR Headset Pro",
    category: "Wearables",
    price: 499.00,
    rating: 4.9,
    reviews: 215,
    image: "assets/product_watch_1778293432340.png"
  },
  {
    id: 6,
    title: "ErgoFlow Wireless Mouse",
    category: "Accessories",
    price: 79.99,
    rating: 4.8,
    reviews: 310,
    image: "assets/product_keyboard_1778293519720.png"
  }
];

const App = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toasts, setToasts] = useState<{id: number, message: string}[]>([]);
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [user, setUser] = useState<AuthUser | null>(null);
  
  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('aura_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData: AuthUser) => {
    setUser(userData);
    localStorage.setItem('aura_user', JSON.stringify(userData));
    showToast(`Welcome back, ${userData.name}!`);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aura_user');
    setCurrentPage('home');
    showToast('Logged out successfully');
  };

  const showToast = (message: string) => {
    const id = Date.now();
    setToasts((prev: any) => [...prev, { id, message }]);
    setTimeout(() => setToasts((prev: any) => prev.filter((t: any) => t.id !== id)), 3000);
  };

  const addToCart = (product: Product) => {
    setCart((prev: CartItem[]) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added ${product.title} to cart`);
  };
  
  const removeFromCart = (id: number) => {
    setCart((prev: CartItem[]) => prev.filter(item => item.product.id !== id));
  };
  
  const updateQuantity = (id: number, delta: number) => {
    setCart((prev: CartItem[]) => prev.map(item => {
      if (item.product.id === id) {
        const newQ = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQ };
      }
      return item;
    }));
  };
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} onAddToCart={addToCart} />;
      case 'products':
        return <ProductsPage onAddToCart={addToCart} searchQuery={searchQuery} />;
      case 'cart':
        return <CartPage cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} onNavigate={navigateTo} />;
      case 'about':
        return <AboutPage />;
      case 'login':
        return <LoginPage onLogin={login} onNavigate={navigateTo} />;
      case 'profile':
        return user ? <ProfilePage user={user} onLogout={logout} onNavigate={navigateTo} /> : <LoginPage onLogin={login} onNavigate={navigateTo} />;
      default:
        return <HomePage onNavigate={navigateTo} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar cartCount={cartCount} currentPage={currentPage} user={user} onNavigate={navigateTo} onSearch={setSearchQuery} />
      
      <main style={{ minHeight: '80vh', paddingTop: '80px' }}>
        {renderPage()}
      </main>

      <Footer onNavigate={navigateTo} />

      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <Check size={20} style={{ color: '#10B981' }} />
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
