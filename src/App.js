import React from 'react';
import './App.css';

const otters = [
  { id: 1, name: 'Barry', image: 'https://placehold.co/300x200/87CEEB/ffffff?text=Barry' },
  { id: 2, name: 'Robin', image: 'https://placehold.co/300x200/98FB98/ffffff?text=Robin' },
  { id: 3, name: 'Maurice', image: 'https://placehold.co/300x200/DDA0DD/ffffff?text=Maurice' },
  { id: 4, name: 'Lesley', image: 'https://placehold.co/300x200/F0E68C/ffffff?text=Lesley' },
  { id: 5, name: 'Barbara', image: 'https://placehold.co/300x200/FFB6C1/ffffff?text=Barbara' },
  { id: 6, name: 'Craig', image: 'https://placehold.co/300x200/B0C4DE/ffffff?text=Craig' },
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Ottergram</h1>
      </header>
      <main className="photo-grid">
        {otters.map((otter) => (
          <div key={otter.id} className="photo-card">
            <img src={otter.image} alt={otter.name} />
            <span className="photo-caption">{otter.name}</span>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;