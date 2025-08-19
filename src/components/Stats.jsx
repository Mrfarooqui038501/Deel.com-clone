import React, { useEffect, useRef, useState } from 'react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { number: '500K+', label: 'Workers onboarded globally' },
    { number: '35K+', label: 'Global businesses supported' },
    { number: '$10B+', label: 'Compliantly processed global payroll' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.7 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);

  const animateNumbers = () => {
    const statElements = document.querySelectorAll('.stat-number');
    
    statElements.forEach((stat, index) => {
      const finalNumber = stats[index].number;
      const numericValue = parseInt(finalNumber.replace(/[^\d]/g, ''));
      const suffix = finalNumber.replace(/[\d]/g, '');
      
      let current = 0;
      const increment = numericValue / 100;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          current = numericValue;
          clearInterval(timer);
        }
        stat.textContent = Math.floor(current) + suffix;
      }, 20);
    });
  };

  return (
    <section className="section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">
                {isVisible ? stat.number : '0'}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;