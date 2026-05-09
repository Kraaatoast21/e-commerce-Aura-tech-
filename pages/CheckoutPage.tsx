/// <reference path="../globals.d.ts" />
interface CheckoutPageProps {
  cart: CartItem[];
  subtotal: number;
  discount: number;
  onNavigate: (page: string, params?: any) => void;
  onPlaceOrder: (order: Order) => void;
}

const CheckoutPage = ({ cart, subtotal, discount, onNavigate, onPlaceOrder }: CheckoutPageProps) => {
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('Standard');
  const [paymentMethod, setPaymentMethod] = useState('GCash');
  
  const shippingFee = shippingMethod === 'Express' ? 15.00 : 5.00;
  const total = subtotal - discount + shippingFee;

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: cart,
      total: total,
      status: 'To Ship',
      date: new Date().toLocaleDateString()
    };
    onPlaceOrder(newOrder);
    onNavigate('profile');
  };

  return (
    <section className="products-section animate-fade-in" style={{ minHeight: '80vh' }}>
      <div className="section-header">
        <h2 className="section-title">Checkout</h2>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Shipping</div>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Payment</div>
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Review</div>
          </div>
        </div>

        <div className="checkout-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {step === 1 && (
              <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Shipping Information</h3>
                <div style={{ padding: '1rem', border: '1px solid var(--accent-primary)', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.05)', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <strong>Default Address</strong>
                    <span style={{ color: 'var(--accent-primary)', fontSize: '0.8rem', cursor: 'pointer' }}>Change</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    John Doe | +63 912 345 6789<br />
                    123 Aura Tech Tower, BGC<br />
                    Taguig City, Metro Manila, 1634
                  </p>
                </div>

                <h3 style={{ marginBottom: '1.5rem' }}>Shipping Options</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div 
                    onClick={() => setShippingMethod('Standard')}
                    style={{ padding: '1rem', border: '1px solid', borderColor: shippingMethod === 'Standard' ? 'var(--accent-primary)' : 'var(--border-color)', borderRadius: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                  >
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Standard Delivery</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Delivery: 3-5 days</div>
                    </div>
                    <strong>$5.00</strong>
                  </div>
                  <div 
                    onClick={() => setShippingMethod('Express')}
                    style={{ padding: '1rem', border: '1px solid', borderColor: shippingMethod === 'Express' ? 'var(--accent-primary)' : 'var(--border-color)', borderRadius: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                  >
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Aura Express</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Delivery: Next Day</div>
                    </div>
                    <strong>$15.00</strong>
                  </div>
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} onClick={() => setStep(2)}>Next: Payment</button>
              </div>
            )}

            {step === 2 && (
              <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Payment Method</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  {['GCash', 'Credit Card', 'Aura Coins', 'COD'].map(method => (
                    <div 
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      style={{ padding: '1.5rem', border: '1px solid', borderColor: paymentMethod === method ? 'var(--accent-primary)' : 'var(--border-color)', borderRadius: '12px', cursor: 'pointer', textAlign: 'center' }}
                    >
                      {method}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>Back</button>
                    <button className="btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Next: Review</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Order Review</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    {cart.map(item => (
                        <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <img src={item.product.image} style={{ width: '40px', height: '40px', borderRadius: '4px' }} />
                                <div>
                                    <div style={{ fontSize: '0.9rem' }}>{item.product.title}</div>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                                </div>
                            </div>
                            <strong>${(item.product.price * item.quantity).toFixed(2)}</strong>
                        </div>
                    ))}
                </div>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Payment: {paymentMethod}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Shipping: {shippingMethod}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setStep(2)}>Back</button>
                    <button className="btn-primary" style={{ flex: 1 }} onClick={handlePlaceOrder}>Place Order</button>
                </div>
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981' }}>
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Shipping Fee</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span>Total</span>
                <span style={{ color: 'var(--accent-primary)' }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
