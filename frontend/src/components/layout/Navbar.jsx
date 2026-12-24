import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import kesariLogo from '../../assets/kesari-logo.png';
import { NAV_LINKS } from '../../utils/constants';
import Button from '../common/Button';

const Navbar = ({ onJoinClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollTop > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`kfc-header ${isScrolled ? 'kfc-header--scrolled' : ''}`}>
        <div className="kfc-container kfc-header__inner">
          <Link to="/" className="kfc-brand-link" aria-label="KESARI FITNESS CLUB Home">
            <img
              src={kesariLogo}
              alt="KESARI FITNESS CLUB Logo"
              className="kfc-logo kfc-logo--header"
            />
          </Link>

          <nav className="kfc-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `kfc-nav__link ${isActive ? 'kfc-nav__link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="kfc-header__actions">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onJoinClick('Quarterly')}
              className="kfc-header__cta"
            >
              Join Now <ArrowUpRight size={16} />
            </Button>

            <button
              type="button"
              className="kfc-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-filter never clips fixed positioning */}
      <div
        className={`kfc-mobile-drawer ${mobileOpen ? 'kfc-mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="kfc-mobile-drawer__inner">
          <nav className="kfc-mobile-nav" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link, idx) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `kfc-mobile-nav__link ${
                    isActive ? 'kfc-mobile-nav__link--active' : ''
                  }`
                }
              >
                <span className="kfc-mobile-nav__idx">0{idx + 1}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="kfc-mobile-drawer__footer">
            <Button
              variant="primary"
              size="lg"
              className="kfc-btn--full"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick('Quarterly');
              }}
            >
              Join Now <ArrowUpRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
