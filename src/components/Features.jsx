import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-chart-bar',
      title: 'Powerful reporting',
      description: 'Unlock unrivaled insights into spending and performance with compensation, OKRs, equity and more for your team in one system.'
    },
    {
      icon: 'fas fa-expand-arrows-alt',
      title: 'Scalability',
      description: 'From contractors and EOR to payroll and PEO, Deel\'s the only platform that can evolve with every stage of your company\'s growth.'
    },
    {
      icon: 'fas fa-headset',
      title: 'Dedicated support',
      description: 'We don\'t rely on third parties, which means you\'ll get a single dedicated POC to work alongside with and guaranteed 1.25 min FRT.'
    },
    {
      icon: 'fas fa-lock',
      title: 'Unrivaled security',
      description: 'Connect your company in a single secure platform. Our platform is GDPR, SOC2, and ISO 27001 compliant.'
    },
    {
      icon: 'fas fa-plug',
      title: 'Seamless integration',
      description: 'Eliminate data silos and reduce manual work with 100+ integrations across your entire tech stack, from accounting to expenses.'
    },
    {
      icon: 'fas fa-heart',
      title: 'Trusted partner',
      description: 'Engage with one partner for your global growth. From M&As to entity set up, partner with our in-house team for all your expansion needs.'
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">The Deel Advantage</h2>
          <p className="section-subtitle">Move faster with HR and payroll for your team in one place</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;