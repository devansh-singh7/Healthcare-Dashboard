import React, { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const MONTH_OPTIONS = [
  'Last 6 months',
  'Last 3 months',
  'Last year',
];

// Diagnosis type icons mapping
const DIAGNOSIS_ICONS = {
  'Hypertension': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  ),
  'Diabetes': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M2 12h20"/>
      <circle cx="12" cy="12" r="10"/>
    </svg>
  ),
  'Asthma': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    </svg>
  ),
  'default': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  )
};

// Get severity config
const getSeverityConfig = (severity) => {
  const lower = (severity || '').toLowerCase();
  if (lower.includes('hard') || lower.includes('high')) return { label: 'Hard', color: '#e2596c', bg: '#ffe6f0' };
  if (lower.includes('medium') || lower.includes('moderate')) return { label: 'Medium', color: '#F59E0B', bg: '#fff3d8' };
  if (lower.includes('low')) return { label: 'Low', color: '#22C55E', bg: '#d8fcf7' };
  return { label: 'Low', color: '#22C55E', bg: '#d8fcf7' };
};

// Get diagnosis icon
const getDiagnosisIcon = (diagnosisName) => {
  const key = Object.keys(DIAGNOSIS_ICONS).find(k => 
    diagnosisName?.toLowerCase().includes(k.toLowerCase())
  );
  return DIAGNOSIS_ICONS[key] || DIAGNOSIS_ICONS.default;
};

// Static data for Blood Pressure Chart as per requirements
const STATIC_LABELS = ['Oct, 2023', 'Nov, 2023', 'Dec, 2023', 'Jan, 2024', 'Feb, 2024', 'Mar, 2024'];
const STATIC_SYSTOLIC = [120, 115, 160, 110, 150, 155];
const STATIC_DIASTOLIC = [110, 65, 105, 90, 70, 75];

function DiagnosisHistory({ patient }) {
  const [range, setRange] = useState('Last 6 months');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const history = patient.diagnosis_history || [];

  const filteredHistory = useMemo(() => {
    const sorted = [...history].sort((a, b) => {
      const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const aIdx = a.year * 12 + months.indexOf(a.month);
      const bIdx = b.year * 12 + months.indexOf(b.month);
      return aIdx - bIdx;
    });
    if (range === 'Last 3 months') return sorted.slice(-3);
    if (range === 'Last year') return sorted.slice(-12);
    return sorted.slice(-6);
  }, [history, range]);

  // Filtered diagnoses for timeline - properly filter by severity
  const filteredDiagnoses = useMemo(() => {
    return filteredHistory.filter(item => {
      // Handle severity filtering
      let matchesSeverity = true;
      if (severityFilter !== 'all') {
        const itemSeverity = (item.label || '').toLowerCase();
        if (severityFilter === 'hard') {
          matchesSeverity = itemSeverity.includes('high');
        } else if (severityFilter === 'medium') {
          matchesSeverity = itemSeverity.includes('moderate');
        } else if (severityFilter === 'low') {
          matchesSeverity = itemSeverity.includes('low') && !itemSeverity.includes('moderate') && !itemSeverity.includes('high');
        }
      }
      // Handle search filtering
      const matchesSearch = !searchQuery || 
        (item.diagnosis_disease || '').toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSeverity && matchesSearch;
    });
  }, [filteredHistory, severityFilter, searchQuery]);

  // Use static chart data matching spec
  const labels = STATIC_LABELS;
  const systolicData = STATIC_SYSTOLIC;
  const diastolicData = STATIC_DIASTOLIC;

  // Latest reading - using static values as per spec
  const systolicLatest = 160;
  const diastolicLatest = 78;
  const systolicLevel = 'Higher than Average';
  const diastolicLevel = 'Lower than Average';

const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#EC4899',
        backgroundColor: 'rgba(236,72,153,0.12)',
        pointBackgroundColor: '#EC4899',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#818CF8',
        backgroundColor: 'rgba(129,140,248,0.12)',
        pointBackgroundColor: '#818CF8',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#072635',
        bodyColor: '#707070',
        borderColor: '#e8ecef',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#707070', font: { size: 11, family: 'Manrope' } },
        border: { display: false },
      },
      y: {
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { color: '#707070', font: { size: 11, family: 'Manrope' } },
        border: { display: false },
        min: 60,
        max: 180,
      },
    },
  };

  const getLevelIcon = (level) => {
    if (!level) return null;
    const lower = level.toLowerCase();
    if (lower.includes('higher') || lower.includes('high')) {
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      );
    }
    if (lower.includes('lower') || lower.includes('low')) {
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      );
    }
    return null;
  };

return (
    <div className="card bp-section">
      <div className="bp-header">
        <div>
          <h2 className="bp-title">Diagnosis History</h2>
          <p className="bp-subtitle">Blood Pressure</p>
        </div>
        <div className="bp-range-select-wrapper">
          <select
            className="bp-range-select"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            {MONTH_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <svg className="bp-select-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div className="bp-content">
        <div className="bp-chart-wrapper">
          <div className="bp-chart-panel">
            <Line data={chartData} options={chartOptions} />
          </div>

          <div className="bp-stats-panel">
            <div className="bp-stat-card">
              <div className="bp-stat-header">
                <span className="bp-stat-dot systolic" />
                  <span className="bp-stat-text">Systolic</span>
              </div>
              <div className="bp-stat-value">{systolicLatest}</div>
              <div className="bp-stat-status higher">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                {systolicLevel}
              </div>
            </div>

            <div className="bp-stat-card">
              <div className="bp-stat-header">
                <span className="bp-stat-dot diastolic" />
                  <span className="bp-stat-text">Diastolic</span>
              </div>
              <div className="bp-stat-value">{diastolicLatest}</div>
              <div className="bp-stat-status lower">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
                {diastolicLevel}
              </div>
            </div>
          </div>
        </div>
      </div>

      <VitalsRow history={filteredHistory} />
    </div>
  );
}

function VitalsRow({ history }) {
  const latest = history[history.length - 1];
  if (!latest) return null;

  const respiratory = latest.respiratory_rate?.value ?? '--';
  const respiratoryLevel = latest.respiratory_rate?.levels ?? 'Normal';
  const temperature = latest.temperature?.value ?? '--';
  const temperatureLevel = latest.temperature?.levels ?? 'Normal';
  const heart = latest.heart_rate?.value ?? '--';
  const heartLevel = latest.heart_rate?.levels ?? 'Normal';

  const getLevelBadge = (level) => {
    const lower = (level || '').toLowerCase();
    if (lower.includes('high') || lower.includes('higher')) return { icon: '↑', color: '#e2596c' };
    if (lower.includes('low') || lower.includes('lower')) return { icon: '↓', color: '#fbb040' };
    return { icon: null, color: '#01b8aa' };
  };

  const rBadge = getLevelBadge(respiratoryLevel);
  const tBadge = getLevelBadge(temperatureLevel);
  const hBadge = getLevelBadge(heartLevel);

  return (
    <div className="vitals-grid" style={{ marginTop: 16 }}>
      <div className="vital-card respiratory">
        <div className="vital-icon">
<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3C6 3 4 4.5 4 7c0 2 1 4 2 5.5C7 13.5 8 15 8 17c0 2-1 4-2 5.5C5 23 4 21 4 19c0-2.5 2-4 4-4h1"/>
            <path d="M16 3c2 0 4 1.5 4 4c0 2.5-2 4-4 4h-1c-2 0-4 1.5-4 4c0 2 1 3.5 2 4.5c1-1 2-2.5 2-4.5c0-2 1-3.5 1-5.5c1-1.5 2-3.5 2-5.5c0-2.5-2-4-4-4"/>
            <path d="M9 7h6"/>
            <path d="M9 11h6"/>
            <path d="M9 15h6"/>
          </svg>
        </div>
        <div className="vital-label">Respiratory Rate</div>
        <div className="vital-value">{respiratory} bpm</div>
        <div className="vital-status" style={{ color: rBadge.color }}>
          {rBadge.icon && <span>{rBadge.icon}</span>}
          {respiratoryLevel}
        </div>
      </div>

      <div className="vital-card temperature">
        <div className="vital-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e2596c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
          </svg>
        </div>
        <div className="vital-label">Temperature</div>
        <div className="vital-value">{temperature}°F</div>
        <div className="vital-status" style={{ color: tBadge.color }}>
          {tBadge.icon && <span>{tBadge.icon}</span>}
          {temperatureLevel}
        </div>
      </div>

      <div className="vital-card heart">
        <div className="vital-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#fbb040" stroke="#fbb040" strokeWidth="0">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <div className="vital-label">Heart Rate</div>
        <div className="vital-value">{heart} bpm</div>
        <div className="vital-status" style={{ color: hBadge.color }}>
          {hBadge.icon && <span>{hBadge.icon}</span>}
          {heartLevel}
        </div>
      </div>
    </div>
  );
}

export default DiagnosisHistory;
