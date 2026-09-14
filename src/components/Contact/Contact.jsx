import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaLinkedin, FaGithub, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: null, msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, msg: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: personalDetails.contact.web3formsKey,
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus({
          type: 'success',
          msg: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          msg: result.message || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        msg: 'An unexpected error occurred. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">08 // Get In Touch</span>
          <h2 className="section-title">Let's build something useful.</h2>
          <p className="section-subtitle">
            Have a project, engineering opportunity, or technical problem worth discussing? Let's connect.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Info Cards */}
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-card glass-card">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-p">
                Feel free to reach out directly via email, phone, or LinkedIn. I am actively exploring Software Engineering & AI opportunities.
              </p>

              <div className="contact-details-list">
                <a href={`mailto:${personalDetails.contact.email}`} className="contact-item">
                  <div className="contact-icon-box">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span className="item-label">Email</span>
                    <span className="item-value">{personalDetails.contact.email}</span>
                  </div>
                </a>

                <a href={`tel:${personalDetails.contact.phone}`} className="contact-item">
                  <div className="contact-icon-box">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <span className="item-label">Phone</span>
                    <span className="item-value">{personalDetails.contact.phone}</span>
                  </div>
                </a>

                <div className="contact-item">
                  <div className="contact-icon-box">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span className="item-label">Location</span>
                    <span className="item-value">{personalDetails.contact.location}</span>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="contact-quick-btns">
                <a
                  href={`mailto:${personalDetails.contact.email}`}
                  className="btn-primary"
                >
                  <FaEnvelope /> Email Me
                </a>
                <a
                  href={personalDetails.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaLinkedin /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Web3Forms Contact Form */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="contact-form glass-card">
              <h3 className="form-title">Send a Direct Message</h3>

              {status.type === 'success' && (
                <div className="alert-box alert-success">
                  <FaCheckCircle /> <span>{status.msg}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="alert-box alert-error">
                  <FaExclamationTriangle /> <span>{status.msg}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="e.g. john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project, team, or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <FaPaperPlane /> <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
