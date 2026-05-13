import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>404 - Page Not Found</h1>
      <Link to="/" style={{ color: '#3b82f6', textDecoration: 'underline' }}>
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
