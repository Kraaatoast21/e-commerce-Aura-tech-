/// <reference path="../globals.d.ts" />
interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <section className="hero">
      <img src="assets/hero_bg_1778293243328.png" alt="Hero Background" className="hero-bg" />
      <div className="hero-overlay"></div>
      <div className="hero-content animate-fade-in">
        <span className="hero-badge">New Arrival</span>
        <h1>Experience the <span>Future</span> of Technology</h1>
        <p>Discover our curated collection of premium electronics designed to elevate your everyday life. Immersive audio, smart wearables, and cutting-edge accessories.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNavigate('products')}>Shop Now</button>
          <button className="btn-secondary" onClick={() => onNavigate('about')}>Explore Features</button>
        </div>
      </div>
    </section>
  );
};
