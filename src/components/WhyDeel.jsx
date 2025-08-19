import React, { useState } from 'react';

const WhyDeel = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    'Industry Leading Experience',
    'Global Compliance',
    'Seamless Operations', 
    'Trusted Partnership'
  ];

  const reasons = [
    {
      title: 'Industry-Leading Experience',
      subtitle: 'Join 35,000+ companies that trust Deel for their global expansion',
      features: [
        {
          icon: 'fas fa-rocket',
          title: 'Lightning-Fast Setup',
          description: '35,000+ global businesses trust our proven onboarding process that gets teams up and running in days, not months.',
          highlight: 'Average setup: 24-48 hours'
        },
        {
          icon: 'fas fa-globe-americas',
          title: 'Unmatched Global Reach',
          description: 'Operate in 150+ countries with local expertise and infrastructure that no other platform can match.',
          highlight: '500K+ workers onboarded globally'
        },
        {
          icon: 'fas fa-award',
          title: 'Proven Track Record',
          description: 'Trusted by industry leaders like Shopify, Nike, and Lego with $10B+ in compliant payroll processing.',
          highlight: '$10B+ processed compliantly'
        }
      ]
    },
    {
      title: 'Continuous Compliance™',
      subtitle: 'Stay ahead of global regulations with our Compliance Hub',
      features: [
        {
          icon: 'fas fa-shield-check',
          title: 'Real-Time Legal Updates',
          description: 'Get instant alerts on regulatory changes across all jurisdictions with our proprietary legal tracking system.',
          highlight: 'Live compliance monitoring'
        },
        {
          icon: 'fas fa-chart-pie',
          title: 'Risk Assessment Tools',
          description: 'Proactive risk warnings and actionable compliance guidance to prevent issues before they arise.',
          highlight: 'Zero compliance violations'
        },
        {
          icon: 'fas fa-user-check',
          title: 'Worker Classification',
          description: 'AI-powered classification tools ensure proper worker categorization across different legal frameworks.',
          highlight: 'Automatic classification'
        }
      ]
    },
    {
      title: 'Operational Excellence',
      subtitle: 'Streamline your global operations with unified platform capabilities',
      features: [
        {
          icon: 'fas fa-cogs',
          title: '100+ Integrations',
          description: 'Seamlessly connect with your existing tech stack from accounting to expenses, eliminating data silos.',
          highlight: 'One-click integrations'
        },
        {
          icon: 'fas fa-clock',
          title: 'Guaranteed Response Time',
          description: 'Industry-leading 1.25 minute first response time with dedicated support that never relies on third parties.',
          highlight: '1.25 min response time'
        },
        {
          icon: 'fas fa-mobile-alt',
          title: 'Self-Serve Platform',
          description: 'Intuitive interface that requires zero training, allowing teams to manage global workforce independently.',
          highlight: 'Zero training required'
        }
      ]
    },
    {
      title: 'Strategic Partnership',
      subtitle: 'More than a vendor - your dedicated global expansion partner',
      features: [
        {
          icon: 'fas fa-handshake',
          title: 'Dedicated Consultants',
          description: 'Personal global workforce consultants who understand your business and provide strategic guidance.',
          highlight: 'Dedicated POC assigned'
        },
        {
          icon: 'fas fa-building',
          title: 'Entity Setup Support',
          description: 'From M&As to entity establishment, our in-house legal team handles complex expansion scenarios.',
          highlight: 'Full legal support'
        },
        {
          icon: 'fas fa-chart-line',
          title: 'Scalability Assurance',
          description: 'The only platform that evolves with you from startup to enterprise, handling thousands of workers.',
          highlight: 'Scales to enterprise'
        }
      ]
    }
  ];

  const companyLogos = [
    { name: 'Shopify', logo: 'fas fa-shopping-cart' },
    { name: 'Nike', logo: 'fas fa-running' },
    { name: 'Lego', logo: 'fas fa-cube' },
    { name: 'Revolut', logo: 'fas fa-credit-card' },
    { name: 'StackOverflow', logo: 'fas fa-stack-overflow' },
    { name: 'Neil Patel', logo: 'fas fa-chart-bar' }
  ];

  return (
    <section className="section why-deel-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Why companies around the world prefer Deel for expanding their team globally
          </h2>
          <p className="section-subtitle">
            Join industry leaders who trust Deel for seamless global expansion with unmatched compliance and support
          </p>
        </div>

        {/* Trusted Companies */}
        <div className="trusted-companies">
          <p className="trusted-label">Trusted by industry leaders</p>
          <div className="company-logos">
            {companyLogos.map((company, index) => (
              <div key={index} className="company-logo">
                <i className={company.logo}></i>
                <span>{company.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="why-deel-tabs">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`why-deel-tab ${activeCategory === index ? 'active' : ''}`}
              onClick={() => setActiveCategory(index)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Dynamic Content */}
        <div className="why-deel-content-wrapper">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`why-deel-content ${activeCategory === index ? 'active' : ''}`}
            >
              <div className="content-header">
                <h3 className="content-title">{reason.title}</h3>
                <p className="content-subtitle">{reason.subtitle}</p>
              </div>
              
              <div className="features-showcase">
                {reason.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="feature-showcase-card">
                    <div className="feature-showcase-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <div className="feature-showcase-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                      <div className="feature-highlight">
                        <i className="fas fa-check-circle"></i>
                        <span>{feature.highlight}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="why-deel-cta">
          <div className="cta-content">
            <h3>Ready to join 35,000+ companies expanding globally with Deel?</h3>
            <p>Get started in 3 easy steps with dedicated onboarding support</p>
            <div className="cta-buttons">
              <button className="btn-primary-large">Start Free Trial</button>
              <button className="btn-secondary-large">Book Consultation</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDeel;