/// <reference path="../globals.d.ts" />
interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
  onNavigate: (page: string) => void;
}

const LoginPage = ({ onLogin, onNavigate }: LoginPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Simple mock login
    const mockUser: AuthUser = {
      email,
      name: email.split('@')[0],
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + email
    };
    onLogin(mockUser);
    onNavigate('home');
  };

  return (
    <div className="products-section animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2rem' }}>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          {isRegister ? 'Join the future of tech today' : 'Enter your details to continue'}
        </p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {isRegister && (
             <div className="form-group">
                <input type="text" placeholder="Full Name" required style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'white' }} />
             </div>
          )}
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
              required 
              style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'white' }} 
            />
          </div>
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
              required 
              style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'white' }} 
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            {isRegister ? 'Sign Up' : 'Sign In'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span 
            onClick={() => setIsRegister(!isRegister)} 
            style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {isRegister ? 'Sign In' : 'Sign Up'}
          </span>
        </div>
      </div>
    </div>
  );
};
