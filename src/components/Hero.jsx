import React from 'react';

const Hero = ({ onGetStarted, onBookDemo }) => {
  return (
    <section className="hero">
      <div className="hero-container">
        <h1>Global payroll, HR & compliance in one platform</h1>
        <p>
          Deel helps tens of thousands of companies expand globally with unmatched speed, 
          flexibility, and compliance. Get our all-in-one global people platform that 
          simplifies how you onboard, manage, and pay your international team.
        </p>
        
        <div className="hero-cta">
          <button className="btn-hero-primary" onClick={onGetStarted}>
            Get started
          </button>
          <button className="btn-hero-secondary" onClick={onBookDemo}>
            Book a demo
          </button>
        </div>

        <div className="hero-image">
          <i className="fas fa-globe" style={{ fontSize: '48px', color: '#00c65e' }}></i>
        </div>
      </div>
    </section>
  );
};

export default Hero;