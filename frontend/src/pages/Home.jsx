import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Dna } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="hero-section"
    >
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Dna size={80} color="#38bdf8" style={{ margin: '0 auto 24px', filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.5))' }} />
      </motion.div>
      <h1 className="gradient-text">Quantum Intelligence<br/>in Gene Editing</h1>
      <p>Next-generation CRISPR design powered by quantum algorithms. Predict off-target effects and optimize guide RNAs with unprecedented accuracy.</p>
      
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button className="btn" onClick={() => {
          localStorage.removeItem('qgen_result');
          navigate('/analysis');
        }}>
          Start Analysis <ArrowRight size={18} />
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/workflow')}>
          View Workflow
        </button>
      </div>
    </motion.div>
  );
}
