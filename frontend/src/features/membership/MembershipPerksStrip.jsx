import React from 'react';
import { Dumbbell, Users, Sprout, Calendar, Infinity as InfinityIcon } from 'lucide-react';

const MEMBERSHIP_PERKS = [
  {
    id: 'zones',
    label: 'Gym Access & Training Zones',
    icon: Dumbbell,
  },
  {
    id: 'coaching',
    label: 'Expert Coaching Support',
    icon: Users,
  },
  {
    id: 'recovery',
    label: 'Recovery & Wellness Facilities',
    icon: Sprout,
  },
  {
    id: 'booking',
    label: 'Flexible Booking',
    icon: Calendar,
  },
  {
    id: 'commitment',
    label: 'No Long-Term Commitment',
    icon: InfinityIcon,
  },
];

const MembershipPerksStrip = () => {
  return (
    <section className="kfc-perks-strip" aria-label="Membership Benefits Highlights">
      <div className="kfc-container">
        <div className="kfc-perks-strip__grid">
          {MEMBERSHIP_PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.id} className="kfc-perks-strip__item">
                <Icon size={24} strokeWidth={2.1} className="kfc-perks-strip__icon" />
                <span className="kfc-perks-strip__label">{perk.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MembershipPerksStrip;
