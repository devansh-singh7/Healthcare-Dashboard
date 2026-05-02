import React from 'react';

function PatientList({ patients, selected, onSelect }) {
  return (
    <div className="patients-panel">
      <div className="patients-header">
        <h2>Patients</h2>
        <button className="search-icon-btn" title="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>
      </div>
      <div className="patients-list">
        {patients.map((patient) => (
          <div
            key={patient.name}
            className={`patient-item ${selected === patient.name ? 'active' : ''}`}
            onClick={() => onSelect(patient.name)}
          >
            <img
              src={patient.profile_picture}
              alt={patient.name}
              className="patient-avatar"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(patient.name)}&background=01b8aa&color=fff`;
              }}
            />
            <div className="patient-info">
              <div className="patient-name">{patient.name}</div>
              <div className="patient-meta">
                {patient.gender}, {patient.age}
              </div>
            </div>
            <button className="patient-options" title="More options">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientList;
