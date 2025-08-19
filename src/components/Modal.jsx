import React, { useState } from 'react';

const Modal = ({ isOpen, onClose, title = "Get Started with Deel" }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    companySize: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('Thank you for your interest! Our team will contact you within 24 hours.');
    
    // Reset form and close modal
    setFormData({
      fullName: '',
      email: '',
      company: '',
      companySize: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: '16px', color: '#1a1a1a' }}>{title}</h3>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>
          Fill out the form below and we'll get back to you within 24 hours.
        </p>
        
        <form className="modal-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Work Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            required
          />
          <select
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
            required
          >
            <option value="">Company Size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-1000">201-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
          
          <div className="modal-buttons">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Request Demo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;