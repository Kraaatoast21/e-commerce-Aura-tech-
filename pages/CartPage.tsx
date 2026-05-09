/// <reference path="../globals.d.ts" />
interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onNavigate: (page: string) => void;
}

const CartPage = ({ cart, onUpdateQuantity, onRemove, onNavigate }: CartPageProps) => {
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <section className="products-section animate-fade-in" style={{ opacity: 0, animationFillMode: 'forwards', minHeight: '70vh' }}>
      <div className="section-header">
        <h2 className="section-title">Shopping Cart</h2>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {cart.length === 0 ? (
          <div className="empty-cart glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: 0 }}>
            <ShoppingCart size={64} className="text-muted" style={{ margin: '0 auto 1.5rem', opacity: 0.5 }} />
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: 'white' }}>Your cart is empty</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Looks like you haven't added any items to your cart yet.</p>
            <button className="btn-primary" onClick={() => onNavigate('products')}>Start Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items" style={{ padding: 0, marginBottom: '2rem' }}>
              {cart.map(item => (
                <div key={item.product.id} className="cart-item glass-panel" style={{ marginBottom: '1rem', background: 'var(--bg-secondary)' }}>
                  <img src={item.product.image} alt={item.product.title} className="cart-item-img" style={{ width: '100px', height: '100px' }} />
                  <div className="cart-item-details" style={{ justifyContent: 'center' }}>
                    <div className="cart-item-title" style={{ fontSize: '1.2rem' }}>{item.product.title}</div>
                    <div className="cart-item-price" style={{ fontSize: '1.1rem' }}>${item.product.price.toFixed(2)}</div>
                  </div>
                  <div className="cart-item-actions" style={{ flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '1.5rem', marginTop: 0 }}>
                    <button className="remove-btn" onClick={() => onRemove(item.product.id)}>
                      <Trash2 size={20} />
                    </button>
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => onUpdateQuantity(item.product.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => onUpdateQuantity(item.product.id, 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-footer glass-panel" style={{ marginTop: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div className="cart-total" style={{ fontSize: '1.5rem' }}>
                <span>Total:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button className="btn-checkout" style={{ width: '100%' }} onClick={() => alert("Checkout process would begin here!")}>Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
