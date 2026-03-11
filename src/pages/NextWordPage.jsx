import { useState } from 'react';
import { predictNextWord } from '../api/nlpApi';
import LoadingSpinner from '../components/LoadingSpinner';

export default function NextWordPage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [temperature, setTemperature] = useState(0.8);

  const handlePredict = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await predictNextWord(text.trim(), temperature);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handlePredict();
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
          }}>⚡</div>
          <div>
            <h1 className="section-title gradient-text">Next Word Predictor</h1>
          </div>
        </div>
        <p className="section-subtitle">Given a sentence, the LSTM model predicts the next word — with top-k sampling for variety.</p>
      </div>

      {/* Card */}
      <div className="glass-card" style={{ padding: '28px' }}>

        {/* Input */}
        <div style={{ marginBottom: '20px' }}>
          <span className="label-text">Enter Sentence</span>
          <input
            type="text"
            className="input-field"
            placeholder='e.g. "The movie was"  →  Press Enter or click Predict'
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ width: '100%' }}
          />
          <p style={{ fontSize: '0.78rem', color: '#475569', marginTop: '6px' }}>
            Tip: Press <kbd style={{ padding: '2px 6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px' }}>Enter</kbd> to predict.
          </p>
        </div>

        {/* Temperature slider */}
        <div style={{ marginBottom: '20px' }}>
          <span className="label-text">
            Sampling Temperature —{' '}
            <span style={{ color: '#818cf8' }}>{temperature.toFixed(1)}</span>
            <span style={{ color: '#475569', marginLeft: '8px', fontWeight: 400, fontSize: '0.78rem' }}>
              (Low = safe &amp; predictable, High = creative &amp; surprising)
            </span>
          </span>
          <input
            type="range"
            min={0.3}
            max={1.5}
            step={0.1}
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#475569', marginTop: '4px' }}>
            <span>0.3 – Focused</span><span>1.5 – Wild</span>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-glow" onClick={handlePredict} disabled={loading || !text.trim()}>
            <span>Predict Next Word</span>
          </button>
          <button
            onClick={handleClear}
            style={{
              padding: '12px 22px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)', color: '#94a3b8', fontWeight: 600,
              cursor: 'pointer', fontSize: '0.88rem', transition: 'all 0.2s',
            }}
          >
            Clear
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ marginTop: '24px' }}>
            <LoadingSpinner message="Predicting next word…" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-box fade-in" style={{ marginTop: '20px' }}>
            ⚠️ {error}
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="fade-in" style={{ marginTop: '24px' }}>

            {/* Sampled pick (Option B) */}
            <div style={{
              padding: '16px 18px', background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.2)', borderRadius: '12px', marginBottom: '14px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className="label-text" style={{ marginBottom: 0 }}>🎲 Sampled Pick</span>
                <span style={{
                  fontSize: '0.72rem', padding: '2px 8px', borderRadius: '4px',
                  background: 'rgba(99,102,241,0.15)', color: '#818cf8',
                  border: '1px solid rgba(99,102,241,0.25)',
                }}>
                  temp={temperature.toFixed(1)}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '8px' }}>
                "<em style={{ color: '#94a3b8' }}>{text}</em>" →
              </div>
              <span className="word-chip" style={{ fontSize: '1.2rem' }}>
                {result.next_word || '(unknown)'}
              </span>
            </div>

            {/* Top-3 model picks (Option A) */}
            {result.top_words && result.top_words.length > 0 && (
              <div style={{
                padding: '16px 18px', background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px',
              }}>
                <span className="label-text" style={{ marginBottom: '12px', display: 'block' }}>
                  🏆 Top {result.top_words.length} Model Candidates
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {result.top_words.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {/* Rank badge */}
                      <span style={{
                        width: '22px', height: '22px', borderRadius: '50%', flexShrink: 0,
                        background: i === 0 ? 'rgba(251,191,36,0.2)' : 'rgba(255,255,255,0.06)',
                        border: `1px solid ${i === 0 ? 'rgba(251,191,36,0.4)' : 'rgba(255,255,255,0.1)'}`,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.72rem', fontWeight: 700,
                        color: i === 0 ? '#fbbf24' : '#475569',
                      }}>{i + 1}</span>

                      {/* Word */}
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600, fontSize: '0.92rem',
                        color: i === 0 ? '#a5b4fc' : '#64748b',
                        minWidth: '120px',
                      }}>
                        {item.word}
                      </span>

                      {/* Probability bar */}
                      <div style={{ flex: 1, position: 'relative' }}>
                        <div style={{
                          height: '5px', borderRadius: '3px', overflow: 'hidden',
                          background: 'rgba(255,255,255,0.06)',
                        }}>
                          <div style={{
                            height: '100%',
                            width: `${Math.min(item.probability * 3, 100)}%`,
                            background: i === 0
                              ? 'linear-gradient(90deg, #6366f1, #8b5cf6)'
                              : 'rgba(255,255,255,0.15)',
                            borderRadius: '3px',
                            transition: 'width 0.6s ease',
                          }} />
                        </div>
                      </div>

                      {/* Percentage */}
                      <span style={{ fontSize: '0.78rem', color: '#475569', minWidth: '46px', textAlign: 'right' }}>
                        {item.probability.toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* How it works */}
      <div className="glass-card" style={{ padding: '20px', marginTop: '20px' }}>
        <h3 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
          How It Works
        </h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['Tokenize input', 'Pad sequence', 'LSTM predict', 'Top-k sample + Top-3 list'].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.72rem', fontWeight: 700, color: '#818cf8',
              }}>{i + 1}</span>
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>{step}</span>
              {i < 3 && <span style={{ color: '#334155' }}>→</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
