import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaPaperPlane,
  FaArrowUp,
  FaCheckCircle,
  FaExclamationTriangle,
} from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';
import { TextReveal } from '../ui/MotionPrimitives';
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
    <section id="contact" className="contact-section section-divider">
      <div className="section-container">
        <div className="contact-editorial-grid">
          {/* Left Bold Typography Closing Column */}
          <motion.div
            className="contact-typography-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">07 / Contact</span>

            <TextReveal
              text="Let's build reliable software together."
              as="h2"
              className="contact-display-heading"
            />

            <p className="contact-lead-copy">
              Open to Software Engineering, Backend, and AI/ML roles.
            </p>

            <a
              href={`mailto:${personalDetails.contact.email}`}
              className="contact-email-display"
            >
              {personalDetails.contact.email}
            </a>

            <div className="contact-meta-rows">
              {personalDetails.contact.secondaryEmail && (
                <div className="contact-meta-item">
                  <span className="contact-meta-label">Personal Email</span>
                  <a
                    href={`mailto:${personalDetails.contact.secondaryEmail}`}
                    className="contact-meta-value"
                  >
                    {personalDetails.contact.secondaryEmail}
                  </a>
                </div>
              )}
              <div className="contact-meta-item">
                <span className="contact-meta-label">Phone</span>
                <a href={`tel:${personalDetails.contact.phone}`} className="contact-meta-value">
                  {personalDetails.contact.phone}
                </a>
              </div>
              <div className="contact-meta-item">
                <span className="contact-meta-label">Location</span>
                <span className="contact-meta-value">{personalDetails.contact.location}</span>
              </div>
            </div>

            <div className="contact-cta-strip">
              <a href={`mailto:${personalDetails.contact.email}`} className="btn-primary">
                <FaEnvelope aria-hidden="true" />
                <span>Start a Conversation</span>
              </a>
              <a
                href={personalDetails.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ext-link"
              >
                <span>LinkedIn</span>
                <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
              </a>
              <a
                href={personalDetails.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ext-link"
              >
                <span>GitHub</span>
                <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
              </a>
              <a
                href={personalDetails.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ext-link"
              >
                <span>Resume</span>
                <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Preserved Web3Forms Message Panel */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="contact-form glass-medium">
              <h3 className="form-title">Send a Direct Message</h3>

              {status.type === 'success' && (
                <div className="alert-box alert-success" role="status">
                  <FaCheckCircle aria-hidden="true" />
                  <span>{status.msg}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="alert-box alert-error" role="alert">
                  <FaExclamationTriangle aria-hidden="true" />
                  <span>{status.msg}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. Alex Rivera"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="e.g. alex@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Share details about your role, team, or engineering project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <FaPaperPlane aria-hidden="true" />
                    <span>Send Message</span>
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
