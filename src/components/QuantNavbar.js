import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const QuantNavbar = () => {
  const location = useLocation();

  return (
    <nav className="quant-subnav" aria-label="Quantitative finance sections">
      <span className="quant-subnav-label">QUANT //</span>
      <ul>
        <li>
          <Link to="/quant" className={location.pathname === '/quant' ? 'active' : ''}>
            Overview
          </Link>
        </li>
        <li>
          <Link to="/quant/coding" className={location.pathname === '/quant/coding' ? 'active' : ''}>
            Coding Problems
          </Link>
        </li>
        <li>
          <Link to="/quant/resources" className={location.pathname === '/quant/resources' ? 'active' : ''}>
            Reading List
          </Link>
        </li>
        <li>
          <Link to="/quant/puzzles" className={location.pathname === '/quant/puzzles' ? 'active' : ''}>
            Puzzles
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default QuantNavbar;
