import { NavLink } from 'react-router-dom';

const NAV = [
  {
    to: '/sentiment',
    label: 'Sentiment Analysis',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: '#4ade80',
  },
  {
    to: '/next-word',
    label: 'Next Word Predictor',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
      </svg>
    ),
    color: '#60a5fa',
  },
  {
    to: '/text-generator',
    label: 'Text Generator',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    color: '#f472b6',
  },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: '260px',
        minWidth: '260px',
        background: 'rgba(15,22,41,0.95)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        backdropFilter: 'blur(20px)',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: '40px', paddingLeft: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <div
            style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px',
            }}
          >
            🧠
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#f1f5f9' }}>NLP Playground</div>
            <div style={{ fontSize: '0.72rem', color: '#475569', fontWeight: 500 }}>AI Language Models</div>
          </div>
        </div>
      </div>

      {/* Nav label */}
      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px', paddingLeft: '4px' }}>
        Tools
      </div>

      {/* Nav links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        {NAV.map(({ to, label, icon, color }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            style={({ isActive }) =>
              isActive ? { '--glow-color': color } : {}
            }
          >
            <span style={{ flexShrink: 0 }}>{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer hint */}
      <div
        style={{
          marginTop: 'auto',
          padding: '14px',
          background: 'rgba(99,102,241,0.06)',
          border: '1px solid rgba(99,102,241,0.12)',
          borderRadius: '10px',
          fontSize: '0.78rem',
          color: '#475569',
          lineHeight: 1.5,
        }}
      >
        ⚡ Models are pre-loaded at server startup for instant inference.
      </div>
    </aside>
  );
}
