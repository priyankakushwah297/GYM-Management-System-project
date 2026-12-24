import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const JoinModal = ({ isOpen, initialPlan = '', onClose }) => {
  const [plan, setPlan] = useState(initialPlan);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [planError, setPlanError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setPlan(initialPlan || '');
    setPlanError('');
    setConfirmed(false);
  }, [initialPlan, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const scrollY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const headerEl = document.querySelector('.kfc-header');

    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevHtmlScrollBehavior = htmlEl.style.scrollBehavior;
    const prevBodyPosition = bodyEl.style.position;
    const prevBodyTop = bodyEl.style.top;
    const prevBodyLeft = bodyEl.style.left;
    const prevBodyRight = bodyEl.style.right;
    const prevBodyWidth = bodyEl.style.width;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;
    const prevHeaderPaddingRight = headerEl ? headerEl.style.paddingRight : '';

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.position = 'fixed';
    bodyEl.style.top = `-${scrollY}px`;
    bodyEl.style.left = '0';
    bodyEl.style.right = '0';
    bodyEl.style.width = '100%';
    bodyEl.style.overflow = 'hidden';

    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
      if (headerEl) {
        headerEl.style.paddingRight = `${scrollbarWidth}px`;
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      htmlEl.style.overflow = prevHtmlOverflow;
      htmlEl.style.scrollBehavior = 'auto';
      bodyEl.style.position = prevBodyPosition;
      bodyEl.style.top = prevBodyTop;
      bodyEl.style.left = prevBodyLeft;
      bodyEl.style.right = prevBodyRight;
      bodyEl.style.width = prevBodyWidth;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      if (headerEl) {
        headerEl.style.paddingRight = prevHeaderPaddingRight;
      }
      window.scrollTo(0, scrollY);
      window.requestAnimationFrame(() => {
        htmlEl.style.scrollBehavior = prevHtmlScrollBehavior;
      });
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!plan) {
      setPlanError('Please select a membership plan.');
      return;
    }
    setPlanError('');
    setConfirmed(true);
  };

  return createPortal(
    <div
      className="kfc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Join KESARI FITNESS CLUB"
      onClick={onClose}
    >
      <div className="kfc-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="kfc-modal__close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <span className="kfc-eyebrow">Membership Pass</span>
        <h3
          style={{
            margin: '0.5rem 0 0.4rem',
            fontFamily: 'var(--kfc-font-display)',
            fontSize: '2.2rem',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          JOIN KESARI FITNESS CLUB
        </h3>
        <p style={{ margin: '0 0 1.4rem', color: 'var(--kfc-grey)', fontSize: '0.92rem' }}>
          Reserve your membership and complimentary onboarding assessment.
        </p>

        {confirmed ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="kfc-alert-success" style={{ marginBottom: 0 }}>
              <CheckCircle2 size={22} color="#F04A16" />
              <span>
                Welcome, <strong>{name || 'Athlete'}</strong>! Your{' '}
                <strong>{plan}</strong> membership request has been registered. Our
                team will reach out on <strong>{phone}</strong> shortly.
              </span>
            </div>
            <Button variant="primary" size="md" onClick={onClose}>
              Back to Website
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="kfc-form-grid">
            <Input
              label="Full Name"
              name="joinName"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Phone Number"
              name="joinPhone"
              type="tel"
              placeholder="08460522983"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Email Address"
              name="joinEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="kfc-form-grid--full"
            />
            <Input
              label="Selected Plan"
              name="joinPlan"
              as="select"
              placeholder="Select a plan"
              value={plan}
              error={planError}
              onChange={(e) => {
                setPlan(e.target.value);
                if (planError) setPlanError('');
              }}
              className="kfc-form-grid--full"
              options={[
                { value: 'Monthly', label: 'Monthly — ₹3,499 / month' },
                { value: 'Quarterly', label: 'Quarterly — ₹8,499 / 3 mo (Recommended)' },
                { value: 'Yearly', label: 'Yearly — ₹28,499 / year' },
              ]}
            />
            <div className="kfc-form-grid--full" style={{ marginTop: '0.4rem' }}>
              <Button type="submit" variant="primary" size="lg" className="kfc-btn--full">
                Confirm Membership Request <ArrowUpRight size={17} />
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};

export default JoinModal;
