import React from 'react';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    {
      icon: '⚡',
      title: 'Sustained Energy',
      description: 'Natural sugars from jaggery provide long-lasting energy without crashes'
    },
    {
      icon: '🧠',
      title: 'Brain Power',
      description: 'Omega-3 from flax seeds and healthy fats boost cognitive function'
    },
    {
      icon: '💪',
      title: 'Muscle Health',
      description: 'Plant-based proteins support muscle growth and recovery'
    },
    {
      icon: '❤️',
      title: 'Heart Healthy',
      description: 'Good fats and fiber help maintain healthy cholesterol levels'
    },
    {
      icon: '🦴',
      title: 'Bone Strength',
      description: 'Calcium from sesame seeds and minerals support bone health'
    },
    {
      icon: '🛡️',
      title: 'Immunity Boost',
      description: 'Antioxidants and vitamins strengthen your immune system'
    }
  ];

  const comparisons = [
    { item: 'Regular Sweets', us: 'Sattva Bites', feature: 'Sugar Type', regular: 'Refined Sugar', sattva: 'Pure Jaggery' },
    { item: 'Regular Sweets', us: 'Sattva Bites', feature: 'Preservatives', regular: 'Yes', sattva: 'None' },
    { item: 'Regular Sweets', us: 'Sattva Bites', feature: 'Nutritional Value', regular: 'Low', sattva: 'High' },
    { item: 'Regular Sweets', us: 'Sattva Bites', feature: 'Energy Release', regular: 'Quick Spike', sattva: 'Sustained' }
  ];

  return (
    <section className="benefits section" id="benefits">
      <div className="container">
        <h2 className="section-title">Why Choose Sattva Bites?</h2>
        <p className="section-subtitle">
          Experience the perfect blend of taste and nutrition with every laddu
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <div className="benefit-content">
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="comparison-section">
          <h3 className="comparison-title">See the Difference</h3>
          <div className="comparison-table">
            <div className="table-header">
              <span>Feature</span>
              <span>Regular Sweets</span>
              <span className="highlight-column">Sattva Bites</span>
            </div>
            {comparisons.map((comp, index) => (
              <div key={index} className="table-row">
                <span className="feature-name">{comp.feature}</span>
                <span className="regular-value">{comp.regular}</span>
                <span className="sattva-value">{comp.sattva}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cta-section">
          <h3>Ready to Make the Healthy Switch?</h3>
          <p>Join thousands who have chosen nutrition without compromising taste</p>
          <button
            className="btn btn-whatsapp"
            onClick={() => {
              const url = `https://wa.me/917702286552?text=${encodeURIComponent('I want to switch to healthy Sattva Bites laddus!')}`;
              window.open(url, '_blank');
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.671.149-.2.297-.771.967-.946 1.165-.175.198-.349.223-.646.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.671-1.611-.922-2.206-.242-.579-.487-.501-.671-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Start Your Health Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default Benefits;