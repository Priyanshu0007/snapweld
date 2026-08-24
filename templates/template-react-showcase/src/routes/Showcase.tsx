import React, { useState, useEffect } from 'react';
import { IconShowcase, IconCheck, IconZap, IconSparkles } from '../components/Icons';

export const Showcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'widgets' | 'table' | 'persistence'>('widgets');
  const [counter, setCounter] = useState(0);
  const [counterHistory, setCounterHistory] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedNotes, setSavedNotes] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('react_single_notes');
      return stored ? JSON.parse(stored) : ['Welcome to React Single File App!', 'Everything runs 100% offline.'];
    } catch (_) {
      return ['Default offline note'];
    }
  });
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('react_single_notes', JSON.stringify(savedNotes));
    } catch (_) {}
  }, [savedNotes]);

  const handleIncrement = () => {
    const next = counter + 1;
    setCounter(next);
    setCounterHistory((prev) => [next, ...prev.slice(0, 4)]);
  };

  const handleDecrement = () => {
    const next = counter - 1;
    setCounter(next);
    setCounterHistory((prev) => [next, ...prev.slice(0, 4)]);
  };

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setSavedNotes([newNote.trim(), ...savedNotes]);
    setNewNote('');
  };

  const sampleComponents = [
    { name: 'Button (Primary)', type: 'Atom', size: '0.4 KB', status: 'Ready' },
    { name: 'Modal Dialog', type: 'Molecule', size: '1.2 KB', status: 'Ready' },
    { name: 'Data Table', type: 'Organism', size: '2.4 KB', status: 'Ready' },
    { name: 'Adaptive Router', type: 'Core', size: '3.1 KB', status: 'Ready' },
    { name: 'Single-File Inliner', type: 'Build', size: '0.8 KB', status: 'Ready' },
  ];

  const filteredComponents = sampleComponents.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span className="badge badge-router">
            <IconShowcase size={12} />
            <span>Interactive Sandbox</span>
          </span>
        </div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Component Showcase</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Explore stateful React components operating without external dependencies.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button
          onClick={() => setActiveTab('widgets')}
          className={`tab-btn ${activeTab === 'widgets' ? 'active' : ''}`}
        >
          Interactive Widgets
        </button>
        <button
          onClick={() => setActiveTab('table')}
          className={`tab-btn ${activeTab === 'table' ? 'active' : ''}`}
        >
          Data Filter & Search
        </button>
        <button
          onClick={() => setActiveTab('persistence')}
          className={`tab-btn ${activeTab === 'persistence' ? 'active' : ''}`}
        >
          Offline Persistence
        </button>
      </div>

      {/* Tab 1: Interactive Widgets */}
      {activeTab === 'widgets' && (
        <div className="grid-2">
          {/* Reactive Counter */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>Reactive Counter & History</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
              State updates trigger instant reactive DOM reconciliations.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
              <button onClick={handleDecrement} className="btn btn-secondary" style={{ width: '48px', height: '48px', fontSize: '1.4rem' }}>
                -
              </button>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, minWidth: '60px', textAlign: 'center', color: '#818cf8' }}>
                {counter}
              </span>
              <button onClick={handleIncrement} className="btn btn-primary" style={{ width: '48px', height: '48px', fontSize: '1.4rem' }}>
                +
              </button>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '14px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Recent Values
              </span>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                {counterHistory.length > 0 ? (
                  counterHistory.map((val, idx) => (
                    <span key={idx} className="badge badge-router">
                      {val}
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No changes yet</span>
                )}
              </div>
            </div>
          </div>

          {/* Modal / Dialog Trigger */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>Modal & Overlay Controller</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
              Test popup overlays and keyboard esc dismissals in standalone file mode.
            </p>

            <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
              <IconSparkles size={16} />
              <span>Open Standalone Modal</span>
            </button>

            {isModalOpen && (
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.75)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000,
                }}
                onClick={() => setIsModalOpen(false)}
              >
                <div
                  className="card"
                  style={{ width: '90%', maxWidth: '480px', animation: 'fadeIn 0.2s ease' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Standalone Modal Active</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px', lineHeight: 1.5 }}>
                    This modal is running 100% in pure React inside your single-file application. No external UI toolkit required.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <button onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
                      Close
                    </button>
                    <button onClick={() => setIsModalOpen(false)} className="btn btn-primary">
                      Got it!
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Data Table & Search */}
      {activeTab === 'table' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>Framework Components Registry</h3>
            <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 14px',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                outline: 'none',
                width: '240px',
              }}
            />
          </div>

          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Component Name</th>
                  <th>Category</th>
                  <th>Bundle Weight</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredComponents.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td><span className="code-inline">{item.type}</span></td>
                    <td style={{ color: 'var(--text-secondary)' }}>{item.size}</td>
                    <td>
                      <span className="badge badge-single">
                        <IconCheck size={12} />
                        <span>{item.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Offline Persistence */}
      {activeTab === 'persistence' && (
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Offline LocalStorage Sandbox</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>
            Even when distributed as a standalone <code className="code-inline">index.html</code>, browser local storage persists across file opens!
          </p>

          <form onSubmit={addNote} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
            <input
              type="text"
              placeholder="Add an offline note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              style={{
                flex: 1,
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 16px',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
            <button type="submit" className="btn btn-primary">
              <IconZap size={16} />
              <span>Save Note</span>
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {savedNotes.map((note, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 16px',
                  background: 'var(--bg-glass)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{note}</span>
                <button
                  onClick={() => setSavedNotes(savedNotes.filter((_, idx) => idx !== i))}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
