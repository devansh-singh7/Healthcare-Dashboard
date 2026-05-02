const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

export async function fetchPatients() {
  const credentials = btoa(`${USERNAME}:${PASSWORD}`);
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Basic ${credentials}`,
    },
  });
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
}

export function getJessicaTaylor(patients) {
  return patients.find(
    (p) => p.name === 'Jessica Taylor'
  );
}
