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
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const companies = [
    {
      name: 'Exituity',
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
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className="companies-dropdown-toggle"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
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
                >
                  {company.name}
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

