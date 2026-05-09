/// <reference path="globals.d.ts" />
const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Aura Pro Wireless Headphones",
    category: "Audio",
    price: 349.99,
    oldPrice: 499.00,
    rating: 4.9,
    reviews: 128,
    image: "assets/product_headphones_1778293281493.png",
    description: "Experience studio-quality sound with our flagship wireless headphones. Features active noise cancellation and 40-hour battery life.",
    colors: ["Space Gray", "Silver", "Midnight Blue"],
    specs: { "Driver": "40mm Dynamic", "Battery": "40 Hours", "Bluetooth": "5.2" }
  },
  {
    id: 2,
    title: "Quantum Smart Watch Series X",
    category: "Wearables",
    price: 299.00,
    oldPrice: 399.00,
    rating: 4.8,
    reviews: 84,
    image: "assets/product_watch_1778293432340.png",
    description: "The ultimate health and fitness companion. Track your heart rate, sleep, and workouts with surgical precision.",
    colors: ["Black", "Rose Gold", "Titanium"],
    sizes: ["40mm", "44mm"],
    specs: { "Display": "Retina OLED", "Waterproof": "50m" }
  },
  {
    id: 3,
    title: "Nexus Mechanical Keyboard",
    category: "Accessories",
    price: 189.50,
    oldPrice: 249.00,
    rating: 4.7,
    reviews: 56,
    image: "assets/product_keyboard_1778293519720.png",
    description: "Precision-engineered mechanical switches for the ultimate typing and gaming experience.",
    colors: ["Carbon", "Frost White"],
    specs: { "Switches": "Cherry MX Blue", "Polling Rate": "1000Hz" }
  },
  {
    id: 4,
    title: "Aura Studio Condenser Mic",
    category: "Audio",
    price: 129.00,
    oldPrice: 159.00,
    rating: 4.6,
    reviews: 42,
    image: "assets/product_headphones_1778293281493.png"
  },
  {
    id: 5,
    title: "Zenith VR Headset Pro",
    category: "Wearables",
    price: 499.00,
    oldPrice: 699.00,
    rating: 4.9,
    reviews: 215,
    image: "assets/product_watch_1778293432340.png"
  },
  {
    id: 6,
    title: "ErgoFlow Wireless Mouse",
    category: "Accessories",
    price: 79.99,
    oldPrice: 99.99,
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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('aura_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedCart = localStorage.getItem('aura_cart');
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedOrders = localStorage.getItem('aura_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  }, [orders]);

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

  const addToCart = (product: Product, color?: string, size?: string) => {
    setCart((prev: CartItem[]) => {
      const existing = prev.find(item => 
        item.product.id === product.id && 
        item.selectedColor === color && 
        item.selectedSize === size
      );
      if (existing) {
        return prev.map(item => 
          (item.product.id === product.id && item.selectedColor === color && item.selectedSize === size) 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { product, quantity: 1, selectedColor: color, selectedSize: size }];
    });
    showToast(`Added ${product.title} to cart`);
  };
  
  const removeFromCart = (index: number) => {
    setCart((prev: CartItem[]) => prev.filter((_, i) => i !== index));
  };
  
  const updateQuantity = (index: number, delta: number) => {
    setCart((prev: CartItem[]) => prev.map((item, i) => {
      if (i === index) {
        const newQ = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQ };
      }
      return item;
    }));
  };

  const placeOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setCart([]);
    showToast('Order placed successfully!');
  };
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateTo = (page: string, params?: any) => {
    if (page === 'product-detail') {
      setSelectedProduct(params);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} onAddToCart={addToCart} />;
      case 'products':
        return <ProductsPage onAddToCart={addToCart} onNavigate={navigateTo} searchQuery={searchQuery} />;
      case 'product-detail':
        return selectedProduct ? <ProductDetailPage product={selectedProduct} onAddToCart={addToCart} onNavigate={navigateTo} /> : <HomePage onNavigate={navigateTo} onAddToCart={addToCart} />;
      case 'cart':
        return <CartPage cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} onNavigate={navigateTo} />;
      case 'checkout':
        return <CheckoutPage 
                    cart={cart} 
                    subtotal={cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)} 
                    discount={0}
                    onNavigate={navigateTo} 
                    onPlaceOrder={placeOrder} 
                />;
      case 'about':
        return <AboutPage />;
      case 'login':
        return <LoginPage onLogin={login} onNavigate={navigateTo} />;
      case 'profile':
        return user ? <ProfilePage user={user} onLogout={logout} onNavigate={navigateTo} orders={orders} /> : <LoginPage onLogin={login} onNavigate={navigateTo} />;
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
