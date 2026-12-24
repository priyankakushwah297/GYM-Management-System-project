import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Navigation } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { BRAND } from '../../utils/constants';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  interest: 'Quarterly Membership',
  message: '',
};

const ContactSection = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="kfc-section kfc-section--charcoal">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Contact Us</span>
          <h2 className="kfc-title">
            STEP INTO <span className="kfc-title__accent">KESARI TODAY</span>
          </h2>
          <p className="kfc-subtitle">
            Schedule a private club tour, book your complimentary assessment, or
            speak with our membership concierge.
          </p>
        </div>

        <div className="kfc-contact-grid">
          {/* Contact Information & Map Placeholder */}
          <div className="kfc-contact-panel">
            <div className="kfc-contact-list">
              <div className="kfc-contact-item">
                <div className="kfc-contact-item__icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong>Club Location</strong>
                  <p>{BRAND.address}</p>
                </div>
              </div>

              <div className="kfc-contact-item">
                <div className="kfc-contact-item__icon">
                  <Phone size={20} />
                </div>
                <div>
                  <strong>Direct Phone</strong>
                  <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
                </div>
              </div>

              <div className="kfc-contact-item">
                <div className="kfc-contact-item__icon">
                  <Mail size={20} />
                </div>
                <div>
                  <strong>Email Concierge</strong>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </div>

              <div className="kfc-contact-item">
                <div className="kfc-contact-item__icon">
                  <Clock size={20} />
                </div>
                <div>
                  <strong>Training Hours</strong>
                  <p>{BRAND.hours}</p>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="kfc-map-placeholder" aria-label="Google Maps Location Placeholder">
              <div className="kfc-map-pin">
                <MapPin size={22} />
              </div>
              <strong>KESARI FITNESS CLUB &bull; BIJAPUR</strong>
              <span>
                Google Maps Interactive Embed Ready &bull; {BRAND.address}
              </span>
              <a
                href="https://maps.google.com/?q=Shivam+Building+Beside+Hanamshetti+Tyres+Gurukul+Road+Bijapur+586101"
                target="_blank"
                rel="noreferrer"
                className="kfc-btn kfc-btn--outline kfc-btn--sm"
                style={{ marginTop: '0.4rem' }}
              >
                <Navigation size={14} /> Open in Google Maps
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry" className="kfc-form-panel">
            <h3
              style={{
                margin: '0 0 0.4rem',
                fontFamily: 'var(--kfc-font-display)',
                fontSize: '2rem',
                textTransform: 'uppercase',
              }}
            >
              Send an Enquiry
            </h3>
            <p style={{ margin: '0 0 1.5rem', color: 'var(--kfc-grey)', fontSize: '0.94rem' }}>
              Leave your details and our head concierge will contact you within 2 hours.
            </p>

            {submitted && (
              <div className="kfc-alert-success" role="status">
                <CheckCircle2 size={20} color="#F04A16" />
                <span>
                  Thank you! Your enquiry has been received by KESARI FITNESS CLUB.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="kfc-form-grid">
              <Input
                label="Full Name"
                name="fullName"
                placeholder="e.g. Aarav Sharma"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="08460522983"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Input
                label="Area of Interest"
                name="interest"
                as="select"
                value={formData.interest}
                onChange={handleChange}
                options={[
                  { value: 'Monthly Membership', label: 'Monthly Membership' },
                  { value: 'Quarterly Membership', label: 'Quarterly Membership (Recommended)' },
                  { value: 'Yearly Membership', label: 'Yearly Membership' },
                  { value: 'Personal Training', label: '1-on-1 Personal Training' },
                  { value: 'Club Tour', label: 'Schedule a Club Tour' },
                ]}
              />
              <Input
                label="Fitness Goals / Message"
                name="message"
                as="textarea"
                placeholder="Tell us about your fitness goals or preferred visit time..."
                value={formData.message}
                onChange={handleChange}
                className="kfc-form-grid--full"
                required
              />

              <div className="kfc-form-grid--full" style={{ marginTop: '0.35rem' }}>
                <Button type="submit" variant="primary" size="lg" className="kfc-btn--full">
                  Submit Enquiry <Send size={16} />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
