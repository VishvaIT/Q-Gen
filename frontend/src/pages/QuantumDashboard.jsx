import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, AlertTriangle } from 'lucide-react';

export default function QuantumDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Cpu color="#a855f7" /> <span className="gradient-text">Quantum Dashboard</span>
      </h2>

      {!data ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          <AlertTriangle size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p>No analysis data found. Please run a DNA analysis first.</p>
        </div>
      ) : (
      <div className="dashboard-grid">
        <div className="glass-panel" style={{ background: 'rgba(168, 85, 247, 0.05)', borderColor: 'rgba(168, 85, 247, 0.2)' }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Optimization Score</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span className="stat-value" style={{ margin: 0, background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {data ? data.quantumScore : '98.4'}%
            </span>
            <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
              <Zap size={14} /> Peak Efficiency
            </span>
          </div>
        </div>

        <div className="glass-panel">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Qubit Circuit Status</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['q[0]', 'q[1]', 'q[2]', 'q[3]'].map((q, i) => (
              <div key={q} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontFamily: 'monospace', width: '40px' }}>{q}</span>
                <div style={{ height: '2px', background: 'var(--glass-border)', flex: 1, position: 'relative' }}>
                  <motion.div 
                    initial={{ left: '0%' }}
                    animate={{ left: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: 'linear' }}
                    style={{ position: 'absolute', top: '-4px', width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </motion.div>
  );
}
