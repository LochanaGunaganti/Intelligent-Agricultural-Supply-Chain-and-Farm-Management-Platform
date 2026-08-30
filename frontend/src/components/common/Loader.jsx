import React from 'react';

const Loader = ({ fullPage = false, size = 'md', text = '' }) => {
  const sizes = { sm: 20, md: 36, lg: 52 };
  const px = sizes[size] || 36;

  if (fullPage) {
    return (
      <div className="loader-fullpage">
        <div className="loader-spinner" style={{ width: px, height: px }} />
        {text && <p className="loader-text">{text}</p>}
      </div>
    );
  }

  return (
    <div className="loader-inline">
      <div className="loader-spinner" style={{ width: px, height: px }} />
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
};

export default Loader;
