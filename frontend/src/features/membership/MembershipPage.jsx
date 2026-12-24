import React from 'react';
import MembershipHero from './MembershipHero';
import MembershipSection from '../home/MembershipSection';
import MemberRatingSection from './MemberRatingSection';
import MembershipPerksStrip from './MembershipPerksStrip';
import MembershipCtaBanner from './MembershipCtaBanner';

const MembershipPage = ({ onJoinClick }) => {
  return (
    <>
      <MembershipHero onJoinClick={onJoinClick} />

      <MembershipSection onJoinClick={onJoinClick} />

      <MemberRatingSection />

      <MembershipPerksStrip />

      <MembershipCtaBanner onJoinClick={onJoinClick} />
    </>
  );
};

export default MembershipPage;
