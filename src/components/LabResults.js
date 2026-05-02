import React from 'react';

function LabResults({ patient }) {
  const labs = patient.lab_results || [];

  return (
    <div className="lab-results-card">
      <h2 className="card-title">Lab Results</h2>
      <ul className="lab-list">
        {labs.map((lab, i) => (
          <li key={i} className="lab-item">
            <span className="lab-name">{lab}</span>
            <button className="lab-download-btn" title="Download">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LabResults;
