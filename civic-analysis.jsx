import React, { useState } from 'react';
export default function WasteDashboard({ records }) {
  const [zone, setZone] = useState('All');
  const zones = [...new Set(records.map(row => row.Zone))];
  const filtered = records.filter(row => zone === 'All' || row.Zone === zone);
  const counts = {};
  filtered.forEach(row => { counts[row.Wardno_Name] = (counts[row.Wardno_Name] || 0) + 1; });
  return <section><select value={zone} onChange={e => setZone(e.target.value)}>
    {['All', ...zones].map(z => <option key={z}>{z}</option>)}
  </select><p>{filtered.length} bin records</p><ul>{Object.entries(counts).map(([ward,n]) => <li key={ward}>{ward}: {n}</li>)}</ul></section>;
}
