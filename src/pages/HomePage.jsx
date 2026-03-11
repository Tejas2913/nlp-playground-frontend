import { Link } from 'react-router-dom';

const TOOLS = [
  {
    to: '/sentiment',
    icon: '😊',
    title: 'Sentiment Analysis',
    desc: 'Detect Positive or Negative sentiment using RNN or LSTM models trained on movie reviews.',
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.15)',
    tag: 'RNN · LSTM',
  },
  {
    to: '/next-word',
    icon: '⚡',
    title: 'Next Word Predictor',
    desc: 'Given a phrase, predict the most likely next word using an LSTM language model.',
    color: '#60a5fa',
    glow: 'rgba(96,165,250,0.15)',
    tag: 'LSTM',
  },
  {
    to: '/text-generator',
    icon: '✍️',
    title: 'Text Generator',
    desc: 'Generate stylistically rich text character-by-character from Shakespeare or classic Books models.',
    color: '#f472b6',
    glow: 'rgba(244,114,182,0.15)',
    tag: 'Char-Level LSTM · Temperature Sampling',
  },
];

export default function HomePage() {
  return (
    <div className="fade-in" style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 24px' }}>

      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🧠</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '14px', lineHeight: 1.15 }}>
          Welcome to <span className="gradient-text">NLP Playground</span>
        </h1>
        <p style={{ color: '#64748b', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7, fontSize: '1rem' }}>
          Explore pre-trained deep learning NLP models interactively. Three tools, one dashboard.
        </p>
      </div>

      {/* Tool cards */}
      <div style={{ display: 'grid', gap: '20px' }}>
        {TOOLS.map(({ to, icon, title, desc, color, glow, tag }) => (
          <Link
            key={to}
            to={to}
            style={{
              textDecoration: 'none',
              display: 'block',
              background: `linear-gradient(135deg, ${glow}, rgba(255,255,255,0.02))`,
              border: `1px solid rgba(255,255,255,0.07)`,
              borderRadius: '16px',
              padding: '24px',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = `0 12px 40px ${glow}`;
              e.currentTarget.style.borderColor = `${color}40`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '18px' }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
                background: `${color}22`, border: `1px solid ${color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px',
              }}>
                {icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>{title}</h2>
                  <span style={{
                    fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px',
                    background: `${color}18`, color, border: `1px solid ${color}33`,
                    fontWeight: 600, whiteSpace: 'nowrap',
                  }}>{tag}</span>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
              <div style={{ color: '#334155', fontSize: '1.3rem', alignSelf: 'center' }}>→</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer note */}
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <p style={{ color: '#334155', fontSize: '0.8rem' }}>
          Models are loaded once at server startup · FastAPI backend · TensorFlow/Keras
        </p>
      </div>
    </div>
  );
}
