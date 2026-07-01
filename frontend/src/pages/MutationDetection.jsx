import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle } from 'lucide-react';

export default function MutationDetection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Activity color="#ef4444" /> <span className="gradient-text">Detected Mutations</span>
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
                <th>Mutation ID</th>
                <th>Position</th>
                <th>Type</th>
                <th>Severity Risk</th>
              </tr>
            </thead>
            <tbody>
              {data.mutations.map((mut, i) => (
                <tr key={i}>
                  <td>MUT-{1000 + i}</td>
                  <td>{mut.position}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      fontSize: '0.8rem',
                      background: mut.type === 'Deletion' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(56, 189, 248, 0.1)',
                      color: mut.type === 'Deletion' ? '#ef4444' : '#38bdf8'
                    }}>
                      {mut.type}
                    </span>
                  </td>
                  <td>Moderate</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
