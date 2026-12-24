import React from 'react';

const PageHeader = ({ eyebrow, title, accent, subtitle }) => {
  return (
    <section className="kfc-page-header">
      <div className="kfc-page-header__glow" aria-hidden="true" />
      <div className="kfc-container kfc-page-header__inner kfc-fade-up">
        <span className="kfc-eyebrow">{eyebrow}</span>
        <h1 className="kfc-page-header__title">
          {title} {accent && <span className="kfc-title__accent">{accent}</span>}
        </h1>
        {subtitle && <p className="kfc-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHeader;
