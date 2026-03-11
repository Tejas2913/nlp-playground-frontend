import { useState } from 'react';
import { analyzeSentiment } from '../api/nlpApi';
import LoadingSpinner from '../components/LoadingSpinner';

export default function SentimentPage() {
  const [text, setText] = useState('');
  const [model, setModel] = useState('lstm');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await analyzeSentiment(text.trim(), model);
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

  return (
    <div className="fade-in" style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
          }}>😊</div>
          <div>
            <h1 className="section-title gradient-text">Sentiment Analysis</h1>
          </div>
        </div>
        <p className="section-subtitle">Detect whether text expresses positive or negative sentiment using RNN or LSTM.</p>
      </div>

      {/* Card */}
      <div className="glass-card" style={{ padding: '28px' }}>

        {/* Model selector */}
        <div style={{ marginBottom: '20px' }}>
          <span className="label-text">Choose Model</span>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['rnn', 'lstm'].map((m) => (
              <button
                key={m}
                onClick={() => setModel(m)}
                style={{
                  padding: '9px 22px',
                  borderRadius: '8px',
                  border: model === m
                    ? '1.5px solid #6366f1'
                    : '1.5px solid rgba(255,255,255,0.08)',
                  background: model === m
                    ? 'rgba(99,102,241,0.18)'
                    : 'rgba(255,255,255,0.03)',
                  color: model === m ? '#818cf8' : '#94a3b8',
                  fontWeight: model === m ? 700 : 500,
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  transition: 'all 0.2s',
                }}
              >
                {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Text input */}
        <div style={{ marginBottom: '20px' }}>
          <span className="label-text">Input Text</span>
          <textarea
            className="input-field"
            placeholder="e.g. This movie was absolutely amazing!"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
          />
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-glow" onClick={handleAnalyze} disabled={loading || !text.trim()}>
            <span>Analyze Sentiment</span>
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
            <LoadingSpinner message="Analyzing sentiment…" />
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
          <div className="fade-in" style={{ marginTop: '24px', padding: '18px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <span className="label-text">Result</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
              <span className={result.sentiment === 'Positive' ? 'badge-positive' : 'badge-negative'}>
                {result.sentiment === 'Positive' ? '😊' : '😞'} {result.sentiment}
              </span>
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                Confidence: <strong style={{ color: '#94a3b8' }}>{(result.score * 100).toFixed(1)}%</strong>
              </span>
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                Model: <strong style={{ color: '#94a3b8' }}>{model.toUpperCase()}</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
