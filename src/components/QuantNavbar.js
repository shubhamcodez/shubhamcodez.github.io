import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const QuantNavbar = () => {
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '');

  return (
    <nav className="quant-subnav" aria-label="Quantitative finance sections">
      <span className="quant-subnav-label">QUANT //</span>
      <ul>
        <li>
          <Link to="/quant/coding" className={path === '/quant/coding' ? 'active' : ''}>
            Coding Problems
          </Link>
        </li>
        <li>
          <Link to="/quant/resources" className={path === '/quant/resources' ? 'active' : ''}>
            Reading List
          </Link>
        </li>
        <li>
          <Link to="/quant/puzzles" className={path === '/quant/puzzles' ? 'active' : ''}>
            Puzzles
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default QuantNavbar;
