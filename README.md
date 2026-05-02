# Healthcare Dashboard – Coalition Technologies Skills Test

A single-page React.js healthcare dashboard displaying patient data for **Jessica Taylor** fetched from the Coalition Technologies Patient Data API.

## Features

- ✅ Fetches Jessica Taylor's data via Basic Auth from `https://fedskillstest.coalitiontechnologies.workers.dev`
- ✅ Blood Pressure chart (Systolic & Diastolic) using Chart.js with range filtering
- ✅ Vitals display: Respiratory Rate, Temperature, Heart Rate
- ✅ Patient list (all patients displayed in sidebar)
- ✅ Diagnostic List with status badges
- ✅ Patient Profile with all details
- ✅ Lab Results with download buttons
- ✅ Responsive design matching the Adobe XD template

## Running the App

### Option 1: Standalone HTML (No build required)
Simply open `index.html` in a browser. All dependencies are loaded via CDN:
- React 18
- Chart.js 4
- Babel standalone (JSX transpilation)
- Google Fonts (Manrope)

> **Note:** The API requires CORS support. Run via a local server if needed:
> ```
> npx serve .
> ```

### Option 2: React App (with npm)
```bash
cd patient-dashboard-react
npm install
npm start
```

## Project Structure

```
/
├── index.html                    ← Standalone single HTML file (works in browser directly)
├── README.md
└── src/                          ← React source components
    ├── App.js                    ← Main App component
    ├── App.css                   ← All styles
    ├── index.js                  ← React entry point
    ├── api.js                    ← API fetch logic
    └── components/
        ├── TopNav.js             ← Navigation bar
        ├── PatientList.js        ← Left sidebar patient list
        ├── DiagnosisHistory.js   ← BP Chart + Vitals
        ├── DiagnosticList.js     ← Diagnostic table
        ├── PatientProfile.js     ← Right panel profile card
        └── LabResults.js         ← Lab results list
```

## API Details

- **Endpoint:** `https://fedskillstest.coalitiontechnologies.workers.dev`
- **Auth:** Basic Auth (`coalition` / `skills-test`)
- **Method:** GET
- **Returns:** Array of patient objects

## Tech Stack

- **React 18** – UI framework
- **Chart.js 4** – Blood pressure line chart
- **Manrope** – Font (Google Fonts)
- **Pure CSS** – Custom styling (no UI framework)
