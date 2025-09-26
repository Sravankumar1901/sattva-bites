import React, { useState, useRef } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const testimonialRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Fitness Enthusiast',
      content: 'Perfect pre-workout snack! The energy from these laddus lasts throughout my gym session. No sugar crashes like regular sweets.',
      rating: 5
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      role: 'IT Professional',
      content: 'Finally, a healthy snack I can have with my evening tea. My kids love them too. Great alternative to junk food.',
      rating: 5
    },
    {
      id: 3,
      name: 'Anita Patel',
      role: 'Mother of Two',
      content: 'My children ask for these laddus instead of chocolates now. I\'m happy they\'re eating something nutritious and traditional.',
      rating: 5
    },
    {
      id: 4,
      name: 'Dr. Suresh Reddy',
      role: 'Nutritionist',
      content: 'I recommend Sattva Bites to my clients. The combination of seeds and jaggery provides excellent nutritional value.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Handle touch events for mobile swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    }
    if (isRightSwipe) {
      prevTestimonial();
    }
  };

  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Join thousands of happy customers who have made the healthy switch
        </p>

        <div className="testimonials-wrapper">
          <button className="nav-btn prev" onClick={prevTestimonial}>
            ‹
          </button>

          <div
            className="testimonial-card"
            ref={testimonialRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="quote-icon">"</div>
            <p className="testimonial-content">
              {testimonials[currentIndex].content}
            </p>
            <div className="rating">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <span key={i} className="star">★</span>
              ))}
            </div>
            <div className="testimonial-author">
              <h4>{testimonials[currentIndex].name}</h4>
              <p>{testimonials[currentIndex].role}</p>
            </div>
          </div>

          <button className="nav-btn next" onClick={nextTestimonial}>
            ›
          </button>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

        <div className="trust-badges">
          <div className="trust-badge">
            <div className="badge-number">100%</div>
            <div className="badge-text">Natural Ingredients</div>
          </div>
          <div className="trust-badge">
            <div className="badge-number">100+</div>
            <div className="badge-text">Happy Customers</div>
          </div>
          <div className="trust-badge">
            <div className="badge-number">4.9★</div>
            <div className="badge-text">Customer Rating</div>
          </div>
          <div className="trust-badge">
            <div className="badge-number">0</div>
            <div className="badge-text">Preservatives</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;