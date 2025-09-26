import React from 'react';
import './Products.css';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Classic Energy Laddu',
      description: 'Traditional recipe with all six superfoods',
      ingredients: 'Jaggery, Flax, Pumpkin, Sesame, Sunflower, Groundnut, Coconut',
      benefits: 'All-day energy, Complete nutrition',
      price: '₹299/box',
      imageUrl: 'https://img.freepik.com/free-photo/motichoor-laddu-indian-sweet-made-gram-flour-very-small-balls-boondis-which-are-deep-fried-soaked-sugar-syrup-before-making-balls_466689-73035.jpg?semt=ais_hybrid&w=740'
    },
    {
      id: 2,
      name: 'Protein Power Laddu',
      description: 'Extra groundnuts for fitness enthusiasts',
      ingredients: 'High protein blend with double groundnuts',
      benefits: 'Muscle building, Post-workout recovery',
      price: '₹349/box',
      imageUrl: 'https://img.freepik.com/free-photo/indian-sweet-food-besan-ladoo-laddu-made-gram-flour-roasted-with-ghee-sugar-selective-focus_466689-72959.jpg?semt=ais_hybrid&w=740'
    },
    {
      id: 3,
      name: 'Immunity Booster Laddu',
      description: 'Enhanced with extra seeds for immunity',
      ingredients: 'Fortified with extra flax and sunflower seeds',
      benefits: 'Immune support, Antioxidant rich',
      price: '₹329/box',
      imageUrl: 'https://img.freepik.com/free-photo/indian-sweet-food-til-gul-laddu-made-sesame-seeds-jaggery-also-known-as-til-ke-ladoo-makar-sankranti-festival-food_466689-72011.jpg?semt=ais_hybrid&w=740'
    },
    {
      id: 4,
      name: 'Kids Special Laddu',
      description: 'Milder taste, perfect for children',
      ingredients: 'Balanced blend with extra coconut',
      benefits: 'Brain development, Growth support',
      price: '₹279/box',
      imageUrl: 'https://img.freepik.com/free-photo/indian-sweet-food-coconut-laddu-nariyal-ladoo_466689-72025.jpg?semt=ais_hybrid&w=740'
    }
  ];

  const handleOrderClick = (productName) => {
    const message = `Hi, I would like to order ${productName}`;
    const url = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="products section" id="products">
      <div className="container">
        <h2 className="section-title">Our Healthy Laddus</h2>
        <p className="section-subtitle">
          Choose from our range of nutritious laddus, each crafted for specific health needs
        </p>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-img"
                  loading="lazy"
                />
                <span className="product-badge">Bestseller</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-details">
                  <div className="detail-item">
                    <span className="detail-label">Ingredients:</span>
                    <span className="detail-value">{product.ingredients}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Benefits:</span>
                    <span className="detail-value">{product.benefits}</span>
                  </div>
                </div>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button
                    className="btn-order"
                    onClick={() => handleOrderClick(product.name)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bulk-order-section">
          <h3>Need Bulk Orders?</h3>
          <p>Perfect for events, corporate gifting, and special occasions</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              const url = `https://wa.me/919999999999?text=${encodeURIComponent('Hi, I need a bulk order of laddus')}`;
              window.open(url, '_blank');
            }}
          >
            Inquire for Bulk Orders
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;