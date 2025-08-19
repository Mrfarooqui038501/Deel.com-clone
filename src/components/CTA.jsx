import React from 'react';

const CTA = ({ onGetStarted }) => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Ready to get started?</h2>
          <p className="section-subtitle">Join 35,000+ companies that trust Deel for their global workforce needs</p>
        </div>
        <button className="btn-cta-white" onClick={onGetStarted}>
          Get started today
        </button>
      </div>
    </section>
  );
};

export default CTA;