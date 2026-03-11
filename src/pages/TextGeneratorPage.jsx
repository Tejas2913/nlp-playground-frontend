import { useState } from 'react';
import { generateText } from '../api/nlpApi';
import LoadingSpinner from '../components/LoadingSpinner';

export default function TextGeneratorPage() {
  const [seedText, setSeedText] = useState('');
  const [dataset, setDataset] = useState('shakespeare');
  const [temperature, setTemperature] = useState(0.7);
  const [length, setLength] = useState(200);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!seedText.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await generateText(seedText.trim(), dataset, length, temperature);
      setResult(res.data.generated_text);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSeedText('');
    setResult('');
    setError('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
          }}>✍️</div>
          <div>
            <h1 className="section-title gradient-text">Text Generator</h1>
          </div>
        </div>
        <p className="section-subtitle">Character-level text generation using LSTM with temperature sampling. Choose your dataset and style.</p>
      </div>

      {/* Controls card */}
      <div className="glass-card" style={{ padding: '28px', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

          {/* Seed text */}
          <div style={{ gridColumn: '1 / -1' }}>
            <span className="label-text">Seed Text</span>
            <textarea
              className="input-field"
              placeholder='e.g. "the night was dark and stormy"'
              value={seedText}
              onChange={(e) => setSeedText(e.target.value)}
              rows={3}
            />
          </div>

          {/* Dataset */}
          <div>
            <span className="label-text">Dataset</span>
            <select
              className="input-field"
              value={dataset}
              onChange={(e) => setDataset(e.target.value)}
            >
              <option value="shakespeare">🎭 Shakespeare</option>
              <option value="books">📚 Books</option>
            </select>
          </div>

          {/* Length */}
          <div>
            <span className="label-text">Output Length — {length} chars</span>
            <input
              type="range"
              min={100}
              max={500}
              step={50}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#475569', marginTop: '4px' }}>
              <span>100</span><span>500</span>
            </div>
          </div>

          {/* Temperature */}
          <div style={{ gridColumn: '1 / -1' }}>
            <span className="label-text">
              Temperature — <span style={{ color: '#818cf8' }}>{temperature.toFixed(1)}</span>
              <span style={{ color: '#475569', marginLeft: '8px', fontWeight: 400, fontSize: '0.8rem' }}>
                (Low = focused, High = creative)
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
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#475569', marginTop: '4px' }}>
              <span>0.3 – Focused</span><span>1.5 – Wild</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn-glow" onClick={handleGenerate} disabled={loading || !seedText.trim()}>
            <span>{loading ? 'Generating…' : 'Generate Text'}</span>
          </button>
          <button
            onClick={handleClear}
            disabled={loading}
            style={{
              padding: '12px 22px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)', color: '#94a3b8', fontWeight: 600,
              cursor: 'pointer', fontSize: '0.88rem', transition: 'all 0.2s',
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="glass-card fade-in" style={{ padding: '28px' }}>
          <LoadingSpinner message={`Generating ${length} characters from ${dataset} model…`} />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="error-box fade-in" style={{ marginBottom: '16px' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Output */}
      {result && !loading && (
        <div className="glass-card fade-in" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span className="label-text" style={{ marginBottom: 0 }}>Generated Output</span>
            <button
              onClick={handleCopy}
              style={{
                padding: '7px 16px', borderRadius: '8px',
                border: copied ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(255,255,255,0.1)',
                background: copied ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.05)',
                color: copied ? '#4ade80' : '#94a3b8',
                fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem',
                transition: 'all 0.25s', display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              {copied ? '✓ Copied!' : '⎘ Copy'}
            </button>
          </div>

          {/* Meta */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
            {[
              { label: 'Dataset', value: dataset === 'shakespeare' ? '🎭 Shakespeare' : '📚 Books' },
              { label: 'Temperature', value: temperature.toFixed(1) },
              { label: 'Length', value: `${length} chars` },
            ].map(({ label, value }) => (
              <span key={label} style={{
                fontSize: '0.78rem', padding: '3px 10px', borderRadius: '6px',
                background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                color: '#818cf8',
              }}>
                {label}: {value}
              </span>
            ))}
          </div>

          {/* Text */}
          <pre
            className="mono-text"
            style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              color: '#cbd5e1',
              background: 'rgba(0,0,0,0.25)',
              padding: '16px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.05)',
              maxHeight: '400px',
              overflowY: 'auto',
            }}
          >
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
