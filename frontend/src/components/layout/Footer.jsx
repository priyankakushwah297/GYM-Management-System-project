import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  ArrowUpRight,
} from 'lucide-react';
import kesariLogo from '../../assets/kesari-logo.png';
import { BRAND, NAV_LINKS } from '../../utils/constants';

const Footer = ({ onJoinClick }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="kfc-footer">
      <div className="kfc-footer__accent-line" />
      <div className="kfc-container">
        <div className="kfc-footer__grid">
          {/* Brand Column */}
          <div className="kfc-footer__brand">
            <Link to="/" className="kfc-brand-link" aria-label="KESARI FITNESS CLUB">
              <img
                src={kesariLogo}
                alt="KESARI FITNESS CLUB Logo"
                className="kfc-logo kfc-logo--footer"
              />
            </Link>
            <p className="kfc-footer__desc">
              Where iron discipline meets luxury athletic training. Built to forge
              strength, endurance, and lifelong confidence.
            </p>
            <div className="kfc-footer__socials" aria-label="Social Media Links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="kfc-social-btn"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="kfc-social-btn"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="kfc-social-btn"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="kfc-social-btn"
                aria-label="X / Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="kfc-footer__col">
            <h4 className="kfc-footer__heading">Quick Links</h4>
            <ul className="kfc-footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link to={link.path} className="kfc-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Membership */}
          <div className="kfc-footer__col">
            <h4 className="kfc-footer__heading">Training Focus</h4>
            <ul className="kfc-footer__links">
              <li>
                <Link to="/#services" className="kfc-footer__link">
                  Weight Training
                </Link>
              </li>
              <li>
                <Link to="/#services" className="kfc-footer__link">
                  Cardio Training
                </Link>
              </li>
              <li>
                <Link to="/#services" className="kfc-footer__link">
                  Personal Training
                </Link>
              </li>
              <li>
                <Link to="/#services" className="kfc-footer__link">
                  Strength Training
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJoinClick('Quarterly')}
                  className="kfc-footer__cta-link"
                >
                  Start Membership <ArrowUpRight size={14} />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="kfc-footer__col">
            <h4 className="kfc-footer__heading">Club Contact</h4>
            <ul className="kfc-footer__contact-list">
              <li>
                <MapPin size={16} className="kfc-footer__icon" />
                <span>{BRAND.address}</span>
              </li>
              <li>
                <Phone size={16} className="kfc-footer__icon" />
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
              </li>
              <li>
                <Mail size={16} className="kfc-footer__icon" />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li>
                <Clock size={16} className="kfc-footer__icon" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="kfc-footer__bottom">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p className="kfc-footer__motto">
            {BRAND.tagline} &bull; TRAIN HARD. STAY STRONG.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
