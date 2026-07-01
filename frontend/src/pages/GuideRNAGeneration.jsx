import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Target, AlertTriangle } from 'lucide-react';

export default function GuideRNAGeneration() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <GitBranch color="#10b981" /> <span className="gradient-text">Guide RNA Optimization</span>
      </h2>

      {!data ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          <AlertTriangle size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p>No analysis data found. Please run a DNA analysis first.</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {data.guideRNAs.map((rna, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>Candidate {i + 1}</span>
                <span style={{ 
                  background: 'rgba(16, 185, 129, 0.1)', 
                  color: '#10b981', 
                  padding: '4px 12px', 
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Target size={14} /> {rna.efficiencyScore}%
                </span>
              </div>
              <div style={{ 
                fontFamily: 'monospace', 
                background: 'rgba(0,0,0,0.2)', 
                padding: '16px', 
                borderRadius: '8px',
                letterSpacing: '2px',
                wordBreak: 'break-all',
                color: '#38bdf8'
              }}>
                {rna.sequence}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
