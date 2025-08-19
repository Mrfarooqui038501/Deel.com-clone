import React, { useState } from 'react';

const PlatformSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    'Global Payroll',
    'EOR Services', 
    'Contractor Management',
    'HR Management'
  ];

  const tabContent = [
    {
      title: 'Global Payroll Solutions',
      subtitle: 'Streamline payroll across 150+ countries with automated compliance',
      services: [
        {
          icon: 'fas fa-calculator',
          title: 'Automated Payroll Processing',
          description: 'Process payroll in multiple currencies with automated tax calculations, deductions, and compliance checks for each country.'
        },
        {
          icon: 'fas fa-shield-alt',
          title: 'Tax & Compliance Management',
          description: 'Stay compliant with local tax laws, social security contributions, and employment regulations in every jurisdiction.'
        },
        {
          icon: 'fas fa-chart-line',
          title: 'Real-time Reporting',
          description: 'Get comprehensive payroll reports and analytics with real-time insights into your global workforce costs.'
        }
      ]
    },
    {
      title: 'Employer of Record (EOR) Services',
      subtitle: 'Hire employees globally without setting up local entities',
      services: [
        {
          icon: 'fas fa-users',
          title: 'Global Employee Onboarding',
          description: 'Onboard employees in 150+ countries within days, handling all legal, tax, and compliance requirements.'
        },
        {
          icon: 'fas fa-building',
          title: 'Entity-free Expansion',
          description: 'Expand to new markets without establishing local entities, reducing costs and administrative burden.'
        },
        {
          icon: 'fas fa-gavel',
          title: 'Legal & Compliance Support',
          description: 'Navigate local employment laws with expert guidance and full legal compliance in every jurisdiction.'
        }
      ]
    },
    {
      title: 'Contractor Management Platform',
      subtitle: 'Manage and pay independent contractors worldwide with ease',
      services: [
        {
          icon: 'fas fa-handshake',
          title: 'Contract Management',
          description: 'Create, manage, and track contractor agreements with built-in compliance and classification tools.'
        },
        {
          icon: 'fas fa-credit-card',
          title: 'Flexible Payment Options',
          description: 'Pay contractors in their preferred currency and method, from bank transfers to digital wallets.'
        },
        {
          icon: 'fas fa-clock',
          title: 'Time & Invoice Tracking',
          description: 'Track work hours, manage invoices, and automate payments with integrated time tracking tools.'
        }
      ]
    },
    {
      title: 'Comprehensive HR Management',
      subtitle: 'All-in-one HR platform for your global workforce',
      services: [
        {
          icon: 'fas fa-user-tie',
          title: 'Performance Management',
          description: 'Set goals, track performance, and conduct reviews with integrated OKR and performance tracking tools.'
        },
        {
          icon: 'fas fa-calendar-alt',
          title: 'Leave & Benefits Administration',
          description: 'Manage time off, benefits enrollment, and employee perks across different countries and regulations.'
        },
        {
          icon: 'fas fa-chart-bar',
          title: 'People Analytics',
          description: 'Get insights into your workforce with comprehensive analytics on engagement, retention, and performance.'
        }
      ]
    }
  ];

  return (
    <section className="section alt-bg">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Deel is your all-in-one Global People Platform</h2>
          <p className="section-subtitle">
            From contractor management to global payroll, we've got everything you need to build and manage your international team.
          </p>
        </div>

        <div className="platform-tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`platform-tab ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="platform-content-wrapper">
          {tabContent.map((content, index) => (
            <div
              key={index}
              className={`platform-content ${activeTab === index ? 'active' : ''}`}
            >
              <div className="section-header" style={{ marginBottom: '40px' }}>
                <h3 className="section-title" style={{ fontSize: '32px' }}>{content.title}</h3>
                <p className="section-subtitle">{content.subtitle}</p>
              </div>
              
              <div className="services-grid">
                {content.services.map((service, serviceIndex) => (
                  <div key={serviceIndex} className="service-card">
                    <div className="service-icon">
                      <i className={service.icon}></i>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;