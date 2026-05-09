interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => (
  <footer>
    <div className="footer-content">
      <div className="footer-col">
        <h3>Aura Tech</h3>
        <p style={{ color: "var(--text-muted)", lineHeight: "1.6" }}>
          Redefining premium electronics with uncompromising quality and futuristic design.
        </p>
      </div>
      <div className="footer-col">
        <h3>Shop</h3>
        <ul>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('products'); }}>Audio</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('products'); }}>Wearables</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('products'); }}>Accessories</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('home'); }}>New Arrivals</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h3>Support</h3>
        <ul>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('about'); }}>Help Center</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('home'); }}>Track Order</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('about'); }}>Returns & Refunds</a></li>
          <li><a href="#" onClick={(e: any) => { e.preventDefault(); onNavigate('about'); }}>Contact Us</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h3>Legal</h3>
        <ul>
          <li><a href="#">Terms of Service</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Cookie Policy</a></li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      &copy; {new Date().getFullYear()} Aura Tech. All rights reserved. Designed for the Future.
    </div>
  </footer>
);
