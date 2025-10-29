import React, { useState } from 'react';
import './App.css';

const AVATARS = [
  { id: 'warrior', label: 'Warrior', src: '/images/warrior.svg' },
  { id: 'paladin', label: 'Paladin', src: '/images/paladin.svg' },
  { id: 'wizard', label: 'Wizard', src: '/images/wizard.svg' },
  { id: 'rogue', label: 'Rogue', src: '/images/rogue.svg' },
];

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function App() {
  const classes = ['Warrior', 'Paladin', 'Wizard', 'Rogue'];
  const totalPoints = 10;

  const [charClass, setCharClass] = useState(classes[0]);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0].id);
  const [stats, setStats] = useState({ strength: 0, endurance: 0, agility: 0, magic: 0 });
  const [showModal, setShowModal] = useState(false);

  const allocated = Object.values(stats).reduce((s, v) => s + v, 0);
  const remaining = totalPoints - allocated;

  function changeStat(key, delta) {
    setStats(prev => {
      const next = { ...prev };
      const newVal = clamp(next[key] + delta, 0, totalPoints);
      const wouldAllocated = allocated - next[key] + newVal;
      if (wouldAllocated > totalPoints) return prev;
      next[key] = newVal;
      return next;
    });
  }

  function reset() {
    setCharClass(classes[0]);
    setName('');
    setAvatar(AVATARS[0].id);
    setStats({ strength: 0, endurance: 0, agility: 0, magic: 0 });
    setShowModal(false);
  }

  function handleGenerate(e) {
    e.preventDefault();
    setShowModal(true);
  }

  const chosenAvatar = AVATARS.find(a => a.id === avatar);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Character Creator</h1>
        <form className="creator" onSubmit={handleGenerate}>
          <label className="row">
            <span>Class</span>
            <select value={charClass} onChange={e => setCharClass(e.target.value)}>
              {classes.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="row">
            <span>Name</span>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter name" />
          </label>

          <div className="row">
            <span>Avatar</span>
            <div className="avatars">
              {AVATARS.map(a => (
                <button
                  key={a.id}
                  type="button"
                  className={`avatar-btn ${avatar === a.id ? 'selected' : ''}`}
                  onClick={() => setAvatar(a.id)}
                  title={a.label}
                >
                  <img src={a.src} alt={a.label} />
                </button>
              ))}
            </div>
          </div>

          <div className="stats">
            <div className="stats-header">Distribute {totalPoints} points (remaining: {remaining})</div>
            {Object.keys(stats).map(key => (
              <div key={key} className="stat-row">
                <div className="stat-name">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                <div className="stat-controls">
                  <button type="button" onClick={() => changeStat(key, -1)} disabled={stats[key] <= 0}>-</button>
                  <div className="stat-value">{stats[key]}</div>
                  <button type="button" onClick={() => changeStat(key, +1)} disabled={remaining <= 0}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="actions">
            <button type="submit" className="generate" disabled={remaining !== 0}>Generate</button>
            <button type="button" className="reset" onClick={reset}>Reset</button>
          </div>
        </form>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h2>Character Summary</h2>
              <div className="summary-row">
                <img src={chosenAvatar?.src} alt={chosenAvatar?.label} className="summary-avatar" />
                <div className="summary-details">
                  <div><strong>Name:</strong> {name || '(unnamed)'}</div>
                  <div><strong>Class:</strong> {charClass}</div>
                </div>
              </div>
              <div className="summary-stats">
                {Object.entries(stats).map(([k, v]) => (
                  <div key={k}><strong>{k}:</strong> {v}</div>
                ))}
              </div>
              <div className="modal-actions">
                <button onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
