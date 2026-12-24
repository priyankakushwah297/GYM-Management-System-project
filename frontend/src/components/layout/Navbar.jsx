import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import kesariLogo from '../../assets/kesari-logo.png';
import { NAV_LINKS } from '../../utils/constants';
import Button from '../common/Button';

const Navbar = ({ onJoinClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [introStage, setIntroStage] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'init';
  });
  const [logoTarget, setLogoTarget] = useState(null);
  const brandLogoRef = useRef(null);
  const timersRef = useRef([]);
  const { pathname } = useLocation();

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  useLayoutEffect(() => {
    if (introStage !== 'init') return;

    const logoEl = brandLogoRef.current;
    if (!logoEl) {
      setIntroStage('done');
      return;
    }

    const rect = logoEl.getBoundingClientRect();
    const fallbackHeight = window.innerWidth <= 680 ? 36 : 44;
    const targetHeight = rect.height || fallbackHeight;
    const targetWidth = rect.width || (targetHeight * 2000) / 661;

    setLogoTarget({
      x: rect.left + targetWidth / 2,
      y: rect.top + targetHeight / 2,
      height: targetHeight,
      startScale: window.innerWidth <= 520 ? 1.75 : 2.4,
    });
    setIntroStage('center');
  }, [introStage]);

  useEffect(() => {
    if (introStage !== 'center' || timersRef.current.length > 0) return;

    timersRef.current = [
      window.setTimeout(() => setIntroStage('top-center'), 520),
      window.setTimeout(() => setIntroStage('dock'), 1320),
      window.setTimeout(() => setIntroStage('done'), 1980),
    ];
  }, [introStage]);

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

  const introActive = introStage !== 'done';

  const floatingLogoStyle = (() => {
    if (!logoTarget) return undefined;
    if (introStage === 'center') {
      return {
        height: `${logoTarget.height}px`,
        transform: `translate3d(50vw, 50vh, 0) translate(-50%, -50%) scale(${logoTarget.startScale})`,
      };
    }
    if (introStage === 'top-center') {
      return {
        height: `${logoTarget.height}px`,
        transform: `translate3d(50vw, ${logoTarget.y}px, 0) translate(-50%, -50%) scale(1)`,
      };
    }
    return {
      height: `${logoTarget.height}px`,
      transform: `translate3d(${logoTarget.x}px, ${logoTarget.y}px, 0) translate(-50%, -50%) scale(1)`,
    };
  })();

  return (
    <>
      {introActive &&
        introStage !== 'init' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`kfc-intro-layer kfc-intro-layer--${introStage}`}
            aria-hidden="true"
          >
            <div className="kfc-intro-backdrop" />
            <div className="kfc-intro-halo" />
            <img
              src={kesariLogo}
              alt=""
              width="2000"
              height="661"
              className={`kfc-logo kfc-intro-logo kfc-intro-logo--${introStage}`}
              style={floatingLogoStyle}
            />
          </div>,
          document.body
        )}

      <header className={`kfc-header ${isScrolled ? 'kfc-header--scrolled' : ''}`}>
        <div className="kfc-container kfc-header__inner">
          <Link
            to="/"
            className={`kfc-brand-link ${introActive ? 'kfc-brand-link--hidden' : ''}`}
            aria-label="KESARI FITNESS CLUB Home"
          >
            <img
              ref={brandLogoRef}
              src={kesariLogo}
              alt="KESARI FITNESS CLUB Logo"
              width="2000"
              height="661"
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
              onClick={() => onJoinClick()}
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
                onJoinClick();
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
