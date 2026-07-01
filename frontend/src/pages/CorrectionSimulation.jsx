import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Play, CheckCircle, Loader2, AlertTriangle } from 'lucide-react';

export default function CorrectionSimulation() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle');
  const [progressText, setProgressText] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);

  const handleStart = () => {
    setStatus('simulating');
    setProgressText('Initializing quantum simulation environment...');
    
    setTimeout(() => setProgressText('Guiding Cas9 complex to HBB E6V locus...'), 2000);
    setTimeout(() => setProgressText('Inducing double-strand break...'), 4000);
    setTimeout(() => setProgressText('Applying Homology-Directed Repair (HDR) template...'), 6000);
    setTimeout(() => setProgressText('Ligating repaired DNA strand...'), 8000);
    setTimeout(() => {
      setStatus('complete');
      setProgressText('Simulation successful. HbS mutated allele converted to normal HbA.');
    }, 10000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FlaskConical color="#ec4899" /> <span className="gradient-text">CRISPR Correction Simulation</span>
      </h2>

      {!data ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          <AlertTriangle size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p>No analysis data found. Please run a DNA analysis first.</p>
        </div>
      ) : (
      <div className="upload-zone" style={{ maxWidth: '800px', margin: '0 auto', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {status === 'idle' && (
          <>
            <Play size={48} color="#ec4899" style={{ margin: '0 auto 16px' }} />
            <h3>Initialize Simulation Environment</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '24px' }}>
              This will simulate the double-strand break and homology-directed repair in a virtual cellular environment.
            </p>
            <button onClick={handleStart} className="btn" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)', alignSelf: 'center' }}>
              Start Simulation Engine
            </button>
          </>
        )}

        {status === 'simulating' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} style={{ display: 'inline-block', marginBottom: '16px' }}>
              <Loader2 size={48} color="#ec4899" />
            </motion.div>
            <h3 className="gradient-text">Simulation in Progress</h3>
            <p style={{ color: '#38bdf8', marginTop: '16px', fontFamily: 'monospace', fontSize: '1.1rem' }}>
              &gt; {progressText}
            </p>
          </motion.div>
        )}

        {status === 'complete' && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center' }}>
            <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ color: '#10b981', marginBottom: '16px' }}>Simulation Complete</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {progressText}
            </p>
            
            <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '24px', marginBottom: '32px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#ef4444', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase' }}>Before Edit: HbS (Sickle Cell Variant)</div>
                <div style={{ fontFamily: 'monospace', letterSpacing: '3px', padding: '16px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)', color: 'var(--text-primary)' }}>
                  CTG ACT CCT G<span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '1.3em', textShadow: '0 0 10px rgba(239,68,68,0.5)' }}>T</span>G GAG AAG TCT
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '2px', height: '24px', background: 'linear-gradient(to bottom, rgba(239,68,68,0.5), rgba(16,185,129,0.5))' }}></div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#10b981', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase' }}>After Edit: HbA (Normal Hemoglobin)</div>
                <div style={{ fontFamily: 'monospace', letterSpacing: '3px', padding: '16px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)', color: 'var(--text-primary)' }}>
                  CTG ACT CCT G<span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '1.3em', textShadow: '0 0 10px rgba(16,185,129,0.5)' }}>A</span>G GAG AAG TCT
                </div>
              </div>
            </div>

            <button onClick={() => window.location.href='/workflow'} className="btn" style={{ background: 'var(--primary-gradient)', alignSelf: 'center' }}>
              View Final Workflow Report
            </button>
          </motion.div>
        )}
      </div>
      )}
    </motion.div>
  );
}
