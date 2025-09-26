import React, { useState } from 'react';
import './Ingredients.css';

const Ingredients = () => {
  const [selectedIngredient, setSelectedIngredient] = useState(null);

  const ingredients = [
    {
      id: 1,
      name: 'Flax Seeds',
      benefits: ['Rich in Omega-3', 'High Fiber', 'Heart Health'],
      description: 'Powerhouse of omega-3 fatty acids and lignans',
      color: '#8B4513',
      imageUrl: 'https://img.freepik.com/free-photo/closeup-shot-flax-seeds-white-surface_181624-9156.jpg?semt=ais_hybrid&w=740'
    },
    {
      id: 2,
      name: 'Pumpkin Seeds',
      benefits: ['Zinc Rich', 'Magnesium', 'Prostate Health'],
      description: 'Loaded with antioxidants and healthy fats',
      color: '#556B2F',
      imageUrl: 'https://media.gettyimages.com/id/1281776671/photo/pumpkin-seeds-on-a-spoon.jpg?s=612x612&w=0&k=20&c=BQhg6jV3VoUpqtEF4CGNCcBepyJXfxcFL-l5zFsB_uU='
    },
    {
      id: 3,
      name: 'Groundnuts',
      benefits: ['Protein Power', 'Energy Boost', 'Good Fats'],
      description: 'Excellent source of plant-based protein',
      color: '#D2691E',
      imageUrl: 'https://media.istockphoto.com/id/1217607758/photo/peeled-peanuts-in-a-silver-bowl-on-wooden-old-table-rustic-style.jpg?s=612x612&w=0&k=20&c=_puQowEVsNmBPNX7QhQ01HFec9qcXiqF3YNOobMO-tM='
    },
    {
      id: 4,
      name: 'Sesame Seeds',
      benefits: ['Calcium Rich', 'Bone Health', 'B Vitamins'],
      description: 'Ancient superfood for strength and vitality',
      color: '#F5DEB3',
      imageUrl: 'https://media.gettyimages.com/id/175492267/photo/integral-sesame-seads.jpg?s=612x612&w=0&k=20&c=k0m4X147hLbv4lVmhWU26p9rmqahP3hO-HYoiuOOQFY='
    },
    {
      id: 5,
      name: 'Sunflower Seeds',
      benefits: ['Vitamin E', 'Immunity', 'Anti-inflammatory'],
      description: 'Natural source of vitamin E and selenium',
      color: '#FFD700',
      imageUrl: 'https://cdn.pixabay.com/photo/2023/08/30/00/24/ai-generated-8222355_640.jpg'
    },
    {
      id: 6,
      name: 'Coconut',
      benefits: ['Natural Energy', 'MCT Fats', 'Brain Health'],
      description: 'Quick energy and medium-chain triglycerides',
      color: '#F5F5DC',
      imageUrl: 'https://cdn.pixabay.com/photo/2024/02/24/23/18/ai-generated-8594906_640.jpg'
    }
  ];

  return (
    <section className="ingredients section" id="ingredients">
      <div className="container">
        <h2 className="section-title">Premium Ingredients</h2>
        <p className="section-subtitle">
          Six superfoods carefully selected for maximum nutrition and authentic taste
        </p>

        <div className="ingredients-grid">
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.id}
              className={`ingredient-card ${selectedIngredient?.id === ingredient.id ? 'active' : ''}`}
              onClick={() => setSelectedIngredient(ingredient)}
              style={{ '--accent-color': ingredient.color }}
            >
              <div className="ingredient-image">
                <img
                  src={ingredient.imageUrl}
                  alt={ingredient.name}
                  className="seed-image"
                  loading="lazy"
                />
              </div>
              <div className="ingredient-content">
                <h3 className="ingredient-name">
                  {ingredient.name}
                </h3>
                <p className="ingredient-desc">{ingredient.description}</p>
                <div className="ingredient-benefits">
                  {ingredient.benefits.map((benefit, index) => (
                    <span key={index} className="benefit-tag">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="ingredients-cta">
          <h3>Pure Jaggery + Premium Seeds = Perfect Health</h3>
          <p>No preservatives, no artificial flavors, just nature's goodness</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              const url = `https://wa.me/917702286552?text=${encodeURIComponent('I want to know more about the ingredients in your laddus')}`;
              window.open(url, '_blank');
            }}
          >
            Get Nutrition Details
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ingredients;