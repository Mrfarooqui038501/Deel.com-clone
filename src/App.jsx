import React, { useState, useEffect } from 'react';
import './App.css';

// Import all components
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Stats from './components/Stats';
import PlatformSection from './components/PlatformSection';
import WhyDeel from './components/WhyDeel';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Modal from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Get Started with Deel');

  // Smooth scrolling for navigation links
  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const target = e.target;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(target.getAttribute('href'));
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  const handleDemoRequest = (title = 'Get Started with Deel') => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  const handleBookDemo = () => {
    setModalTitle('Book a Demo');
    setIsModalOpen(true);
  };

  const handleGetStarted = () => {
    setModalTitle('Get Started with Deel');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="App">
      {/* External CSS and Font imports would go in index.html or App.css */}
      
      <Navigation onDemoRequest={handleDemoRequest} />
      
      <main>
        <Hero 
          onGetStarted={handleGetStarted} 
          onBookDemo={handleBookDemo} 
        />
        
        <Stats />
        
        <PlatformSection />
        
        <WhyDeel />
        
        <Features />
        
        <Testimonials />
        
        <CTA onGetStarted={handleGetStarted} />
      </main>
      
      <Footer />
      
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal}
        title={modalTitle}
      />
    </div>
  );
}

export default App;