/// <reference path="../globals.d.ts" />
interface ProfilePageProps {
  user: AuthUser;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

const ProfilePage = ({ user, onLogout, onNavigate }: ProfilePageProps) => {
  return (
    <section className="products-section animate-fade-in" style={{ minHeight: '70vh' }}>
      <div className="section-header">
        <h2 className="section-title">My Profile</h2>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
          <img 
            src={user.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aura'} 
            alt="Avatar" 
            style={{ width: '120px', height: '120px', borderRadius: '50%', marginBottom: '1.5rem', border: '3px solid var(--accent-primary)' }} 
          />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{user.name}</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{user.email}</p>
          <button className="btn-secondary" onClick={onLogout} style={{ width: '100%', borderColor: '#ef4444', color: '#ef4444' }}>Logout</button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Account Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Orders</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12</div>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Rewards Points</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>2,450</div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Recent Activity</h3>
            <p style={{ color: 'var(--text-muted)' }}>No recent activity to show.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
