import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../utils/constants';

const Sidebar = () => {
  return (
    <aside className="kfc-sidebar" aria-label="Page Navigation">
      <nav className="kfc-sidebar__nav">
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `kfc-sidebar__item ${isActive ? 'kfc-sidebar__item--active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
