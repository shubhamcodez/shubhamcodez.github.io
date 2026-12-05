import React from 'react';

const Resume = () => {
  return (
    <div className="container">
      <div className="resume-container">
        <iframe
          src={`${process.env.PUBLIC_URL}/Shubham Singh Resume 2025.pdf`}
          width="100%"
          height="100%"
          title="Shubham Singh Resume"
        />
      </div>
    </div>
  );
};

export default Resume; 