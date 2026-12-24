import React from 'react';
import CoachesHero from './CoachesHero';
import CoachesSection from '../home/CoachesSection';

const CoachesPage = ({ onJoinClick }) => {
  return (
    <>
      <CoachesHero onJoinClick={onJoinClick} />

      <CoachesSection />
    </>
  );
};

export default CoachesPage;
