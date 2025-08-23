import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlEnvolope, SlPhone, SlLocationPin, SlGlobe } from 'react-icons/sl';
import './ContactPage.css';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        comment: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page">
      <div className="contact-page__hero">
        <h1 className="contact-page__hero-title">CONTACT</h1>
      </div>
      
      <div className="contact-page__content">
        <div className="contact-page__container">
          <div className="contact-page__form-section">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="contact-page__form-container"
            >
              <h2 className="contact-page__section-title">Send a message</h2>
              <p className="contact-page__section-subtitle">
                Just fill out the form here and we'll get back to you as soon as possible.
              </p>
              
              {submitSuccess ? (
                <div className="contact-page__success-message">
                  Thank you for your message! We'll get back to you soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-page__form">
                  <div className="contact-page__form-row">
                    <div className="contact-page__form-group">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        required
                        className="contact-page__input"
                      />
                    </div>
                    
                    <div className="contact-page__form-group">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        required
                        className="contact-page__input"
                      />
                    </div>
                  </div>
                  
                  <div className="contact-page__form-group">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className="contact-page__input"
                    />
                  </div>
                  
                  <div className="contact-page__form-group">
                    <textarea
                      name="comment"
                      value={formData.comment}
                      onChange={handleChange}
                      placeholder="Comment"
                      rows={8}
                      required
                      className="contact-page__textarea"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-page__submit-btn"
                  >
                    {isSubmitting ? 'SENDING...' : 'SEND'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
          
          <div className="contact-page__info-section">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="contact-page__info-container"
            >
              <h2 className="contact-page__section-title">Theme Xtra</h2>
              <p className="contact-page__section-subtitle">
                Have a question? Give us a call or fill out the contact form. We'd love to hear from you
              </p>
              
              <div className="contact-page__info-items">
                <div className="contact-page__info-item">
                  <SlLocationPin className="contact-page__info-icon" />
                  <div>
                    <strong>Address</strong>
                    <p>123 Sky Tower, West 21th Street, Suite 721, NY</p>
                  </div>
                </div>
                
                <div className="contact-page__info-item">
                  <SlPhone className="contact-page__info-icon" />
                  <div>
                    <strong>Phone</strong>
                    <p>+844 123 456 789</p>
                  </div>
                </div>
                
                <div className="contact-page__info-item">
                  <SlEnvolope className="contact-page__info-icon" />
                  <div>
                    <strong>Email</strong>
                    <p>sale@yourcompany.com</p>
                  </div>
                </div>
                
                <div className="contact-page__info-item">
                  <SlGlobe className="contact-page__info-icon" />
                  <div>
                    <strong>Website</strong>
                    <p>www.example.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="contact-page__map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215760894935!2d-73.99610798459373!3d40.75903417932695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855a96da09d%3A0x860bf5a5e1a00a68!2sBroadway%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1628787932995!5m2!1sen!2s" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            title="Store Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};