/// <reference path="../globals.d.ts" />
const AboutPage = () => {
  return (
    <section className="products-section animate-fade-in" style={{ opacity: 0, animationFillMode: 'forwards', minHeight: '60vh' }}>
      <div className="section-header">
        <h2 className="section-title">About Aura Tech</h2>
        <p className="section-subtitle">Our mission and vision for the future of technology.</p>
      </div>
      
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.1rem', padding: '3rem' }}>
        <p style={{ marginBottom: '1.5rem' }}>
          Welcome to Aura Tech, your premier destination for cutting-edge electronics and smart gadgets. Founded in 2026, we believe that technology should be both beautiful and functional, seamlessly integrating into your daily life to elevate your everyday experiences.
        </p>
        <p style={{ marginBottom: '1.5rem' }}>
          We curate only the highest quality products from trusted manufacturers around the globe. Whether you're an audiophile looking for the perfect soundscape, a fitness enthusiast tracking every metric, or a professional optimizing your workspace, Aura Tech has carefully selected the tools you need.
        </p>
        <p>
          Our team of tech enthusiasts rigorously tests every product before it reaches our store, ensuring that when you shop with Aura Tech, you're investing in innovation, durability, and stunning design.
        </p>
      </div>
    </section>
  );
};
