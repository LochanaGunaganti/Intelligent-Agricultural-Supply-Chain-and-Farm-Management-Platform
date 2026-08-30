import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Leaf } from 'lucide-react';

const NotFound = () => (
  <div className="notfound">
    <div className="notfound__code">404</div>
    <h1 className="notfound__title">Page Not Found</h1>
    <p className="notfound__desc">
      The page you're looking for doesn't exist or has been moved.
      Let's get you back on track.
    </p>
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Link to="/" className="btn btn--primary btn--lg">
        <Home size={18} /> Back to Home
      </Link>
    </div>
  </div>
);

export default NotFound;
