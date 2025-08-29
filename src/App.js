import React from 'react';
import './App.css';

function App() {
  const projects = [
    {
      name: 'GuardianNet',
      desc: 'Family & Child Device Safety Platform',
      link: 'http://localhost:4000' // or GitHub/live demo URL later
    },
    {
      name: 'ForenScope',
      desc: 'Rapid Mobile Forensics Suite',
      link: 'http://localhost:5000'
    },
    {
      name: 'ThreatSim',
      desc: 'Public Cyber Awareness Simulator',
      link: 'http://localhost:3000'
    },
    {
      name: 'LocationGuard',
      desc: 'Control & Transparency on Location Data',
      link: 'http://localhost:4001'
    }
  ];

  return (
    <div className="portfolio-container">
      <header>
        <h1>My Portfolio</h1>
        <p>Explore my cross‑platform security & privacy projects</p>
      </header>
      <div className="grid">
        {projects.map((p, idx) => (
          <a key={idx} href={p.link} className="tile" target="_blank" rel="noreferrer">
            <h2>{p.name}</h2>
            <p>{p.desc}</p>
          </a>
        ))}
      </div>
      <footer>
        <small>© {new Date().getFullYear()} S1nce1992 — All Rights Reserved</small>
      </footer>
    </div>
  );
}

export default App;
