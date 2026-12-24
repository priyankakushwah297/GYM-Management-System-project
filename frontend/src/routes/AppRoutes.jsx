import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import KesariMethodCta from '../components/layout/KesariMethodCta';
import HomePage from '../features/home/HomePage';
import TrainingPage from '../features/training/TrainingPage';
import CoachesPage from '../features/coaches/CoachesPage';
import MembershipPage from '../features/membership/MembershipPage';
import ContactPage from '../features/contact/ContactPage';
import JoinModal from '../features/home/JoinModal';

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      const rafId = window.requestAnimationFrame(() => {
        scrollToTarget();
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
};

const AppShell = () => {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const { pathname } = useLocation();
  const showMethodCta = pathname !== '/membership';

  const handleOpenJoin = (planName = '') => {
    setSelectedPlan(typeof planName === 'string' ? planName : '');
    setJoinModalOpen(true);
  };

  return (
    <div className="kfc-app-shell">
      <ScrollManager />
      <Navbar onJoinClick={handleOpenJoin} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage onJoinClick={handleOpenJoin} />} />
          <Route path="/training" element={<TrainingPage onJoinClick={handleOpenJoin} />} />
          <Route path="/coaches" element={<CoachesPage onJoinClick={handleOpenJoin} />} />
          <Route path="/membership" element={<MembershipPage onJoinClick={handleOpenJoin} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {showMethodCta && <KesariMethodCta />}
      <Footer onJoinClick={handleOpenJoin} />

      <JoinModal
        isOpen={joinModalOpen}
        initialPlan={selectedPlan}
        onClose={() => setJoinModalOpen(false)}
      />
    </div>
  );
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
};

export default AppRoutes;
