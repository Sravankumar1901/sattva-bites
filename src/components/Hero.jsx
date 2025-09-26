import React from 'react';
import './Hero.css';

const Hero = () => {
  const whatsappNumber = '+917702286552';
  const whatsappMessage = 'Hi! I\'m interested in ordering from Sattva Bites. Can you please share:\n1. What varieties of laddus are available?\n2. Current prices and pack sizes\n3. How to place an order\n4. Delivery options\n\nThank you!';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-slideInLeft">
            <h1 className="hero-title">
              Ancient Wisdom,<br />
              <span className="highlight">Modern Nutrition</span>
            </h1>
            <p className="hero-subtitle">
              Handcrafted laddus made with premium seeds, nuts, and pure jaggery.
              Experience the perfect blend of taste and health in every bite.
            </p>
            <div className="hero-features">
              <div className="feature-badge">
                <span className="feature-icon">✓</span>
                No Refined Sugar
              </div>
              <div className="feature-badge">
                <span className="feature-icon">✓</span>
                6 Superfoods
              </div>
              <div className="feature-badge">
                <span className="feature-icon">✓</span>
                100% Natural
              </div>
            </div>
            <div className="hero-cta">
              <button className="btn btn-whatsapp" onClick={handleWhatsAppClick}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.671.149-.2.297-.771.967-.946 1.165-.175.198-.349.223-.646.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.671-1.611-.922-2.206-.242-.579-.487-.501-.671-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Order Now on WhatsApp
              </button>
            </div>
          </div>
          <div className="hero-image animate-slideInRight">
            <img
              src="/hero_image.jpeg"
              alt="Sattva Bites Traditional Healthy Laddus"
              className="hero-product-image animate-float"
            />
            <div className="floating-badge">
              <span className="badge-text">Wholesome Energy in Every Bite</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;