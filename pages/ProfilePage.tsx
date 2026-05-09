/// <reference path="../globals.d.ts" />
interface ProfilePageProps {
  user: AuthUser;
  onLogout: () => void;
  onNavigate: (page: string, params?: any) => void;
  orders: Order[];
}

const ProfilePage = ({ user, onLogout, onNavigate, orders }: ProfilePageProps) => {
  const [activeTab, setActiveTab] = useState<'To Ship' | 'To Receive' | 'Completed'>('To Ship');

  const filteredOrders = orders.filter(o => o.status === activeTab);

  return (
    <div className="products-section animate-fade-in" style={{ maxWidth: '1000px' }}>
      <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyInContent: 'center', fontSize: '3rem' }}>
            {user.name[0]}
          </div>
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>{user.name}</h1>
            <p style={{ color: 'var(--text-muted)' }}>{user.email}</p>
          </div>
          <button className="btn-secondary" onClick={onLogout} style={{ marginLeft: 'auto' }}>Logout</button>
        </div>

        <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
          {['To Ship', 'To Receive', 'Completed'].map((tab: any) => (
            <div 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '1rem 0', 
                cursor: 'pointer', 
                borderBottom: activeTab === tab ? '3px solid var(--accent-primary)' : '3px solid transparent',
                color: activeTab === tab ? 'white' : 'var(--text-muted)',
                fontWeight: '600',
                transition: '0.3s'
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        <div className="orders-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {filteredOrders.length > 0 ? filteredOrders.map(order => (
            <div key={order.id} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Order ID: {order.id}</span>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{order.status}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img src={item.product.image} style={{ width: '50px', height: '50px', objectFit: 'contain', background: 'white', borderRadius: '8px' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600' }}>{item.product.title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>x{item.quantity} {item.selectedColor}</div>
                    </div>
                    <div>${(item.product.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '1.5rem', paddingTop: '1rem', textAlign: 'right' }}>
                <span style={{ fontSize: '1.1rem' }}>Total: <strong style={{ color: 'white' }}>${order.total.toFixed(2)}</strong></span>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              No orders in this section.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
