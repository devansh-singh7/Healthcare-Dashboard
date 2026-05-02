import React from 'react';

function statusClass(status) {
  const s = (status || '').toLowerCase();
  if (s.includes('normal') || s.includes('cured')) return 'normal';
  if (s.includes('observation') || s.includes('follow') || s.includes('recov')) return 'low';
  return 'abnormal';
}

function DiagnosticList({ patient }) {
  const diagnostics = patient.diagnostic_list || [];

  return (
    <div className="card">
      <h2 className="card-title">Diagnostic List</h2>
      <table className="diag-table">
        <thead>
          <tr>
            <th>Problem/Diagnosis</th>
            <th>Description</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {diagnostics.map((d, i) => (
            <tr key={i}>
              <td>
                <div className="diag-problem">{d.name}</div>
              </td>
              <td>
                <div className="diag-desc">{d.description}</div>
              </td>
              <td>
                <span className={`status-badge ${statusClass(d.status)}`}>{d.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DiagnosticList;
