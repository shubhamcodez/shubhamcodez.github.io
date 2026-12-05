import React, { useState, useEffect, useRef } from 'react';

const CompaniesDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside, { passive: true });
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Touch devices emulate mouseenter before click, which would open then instantly close the menu.
  // Only use hover behavior on devices that can actually hover.
  const canHover = () =>
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(hover: hover)').matches;

  const companies = [
    {
      name: 'Exituity',
      status: 'Wrapped Dec 2026',
      url: 'https://exituity.com'
    },
    {
      name: 'Qapture',
      url: 'https://qapture-frontend.vercel.app/'
    }
  ];

  return (
    <li
      className="companies-dropdown"
      ref={dropdownRef}
      onMouseLeave={() => {
        if (canHover()) setIsOpen(false);
      }}
    >
      <button
        className="companies-dropdown-toggle"
        onClick={() => setIsOpen((open) => !open)}
        onMouseEnter={() => {
          if (canHover()) setIsOpen(true);
        }}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Companies
        <span className="dropdown-arrow">{isOpen ? '▲' : '▼'}</span>
      </button>
      {isOpen && (
        <div className="companies-dropdown-menu">
          <ul className="dropdown-list">
            {companies.map((company) => (
              <li key={company.name}>
                  <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dropdown-link"
                  style={{ gap: '12px', whiteSpace: 'nowrap' }}
                >
                  <span>
                    {company.name}
                    {company.status && (
                      <span
                        style={{
                          marginLeft: '7px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          fontWeight: 400,
                          color: 'var(--muted-color)',
                        }}
                      >
                        · {company.status}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

export default CompaniesDropdown;

