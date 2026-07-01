import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, AlertTriangle } from 'lucide-react';

export default function OffTargetPrediction() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ShieldAlert color="#f59e0b" /> <span className="gradient-text">Off-Target Risk Prediction</span>
      </h2>

      {!data ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          <AlertTriangle size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p>No analysis data found. Please run a DNA analysis first.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Locus</th>
                <th>Chromosome</th>
                <th>Risk Score (Lower is better)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.offTargetRisks.map((risk, i) => (
                <tr key={i}>
                  <td>Locus-{1000 + i}</td>
                  <td><span style={{ fontFamily: 'monospace' }}>{risk.chromosomeLocation}</span></td>
                  <td>{risk.score} / 100</td>
                  <td>
                    <span style={{ 
                      color: risk.score > 2 ? '#f59e0b' : '#10b981',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: risk.score > 2 ? '#f59e0b' : '#10b981' }} />
                      {risk.score > 2 ? 'Warning' : 'Safe'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
