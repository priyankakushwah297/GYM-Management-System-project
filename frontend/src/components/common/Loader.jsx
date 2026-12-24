import React from 'react';

const Loader = ({ label = 'Loading...' }) => {
  return (
    <div className="kfc-loader" role="status" aria-live="polite">
      <span className="kfc-loader__ring" />
      <span className="kfc-loader__text">{label}</span>
    </div>
  );
};

export default Loader;
