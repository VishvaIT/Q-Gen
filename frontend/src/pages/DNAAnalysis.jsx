import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Loader2, CheckCircle } from 'lucide-react';

export default function DNAAnalysis() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.name.endsWith('.txt') || droppedFile.name.endsWith('.fasta'))) {
      setFile(droppedFile);
    } else {
      alert("Please upload a .txt or .fasta file.");
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const analyzeFile = async () => {
    if (!file) return;
    setLoading(true);
    
    // Simulate reading file and sending POST request
    const mockSequence = "ATCGTACGATCGTACGATCGTACG"; // Mocked for demonstration
    
    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: mockSequence })
      });
      const data = await response.json();
      if (!response.ok) {
        alert("Server error: " + (data.error || "Failed to analyze"));
        return;
      }
      setResult(data);
      // Store in localStorage so other pages can read the mock data
      localStorage.setItem('qgen_result', JSON.stringify(data));
    } catch (error) {
      console.error("Error analyzing:", error);
      alert("Failed to connect to backend server. Make sure it is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel">
      <h2 style={{ marginBottom: '24px' }}><span className="gradient-text">DNA Sequence Analysis</span></h2>
      
      {!result ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
          <div 
            className="upload-zone"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => document.getElementById('fileUpload').click()}
            style={{ width: '100%', maxWidth: '600px' }}
          >
            <UploadCloud size={48} />
            <h3>{file ? file.name : "Drag & Drop your sequence file here"}</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Supports .fasta or .txt formats</p>
            <input 
              type="file" 
              id="fileUpload" 
              style={{ display: 'none' }} 
              accept=".txt,.fasta"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
          
          <button 
            className="btn" 
            onClick={analyzeFile} 
            disabled={!file || loading}
            style={{ opacity: (!file || loading) ? 0.5 : 1 }}
          >
            {loading ? <Loader2 size={18} className="spin" /> : "Analyze Sequence"}
          </button>
        </div>
      ) : (
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: '#10b981' }}>
            <CheckCircle />
            <h3>Analysis Complete</h3>
          </div>
          <div className="dashboard-grid">
            <div className="glass-panel stat-card">
              <span style={{ color: 'var(--text-secondary)' }}>Sequence Length</span>
              <span className="stat-value">{result.length} bp</span>
            </div>
            <div className="glass-panel stat-card">
              <span style={{ color: 'var(--text-secondary)' }}>Detected Mutations</span>
              <span className="stat-value">{result.mutations?.length || 0}</span>
            </div>
            <div className="glass-panel stat-card">
              <span style={{ color: 'var(--text-secondary)' }}>Quantum Optimization</span>
              <span className="stat-value">{result.quantumScore}%</span>
            </div>
          </div>
          <button className="btn btn-secondary" style={{ marginTop: '24px' }} onClick={() => {
            setResult(null);
            localStorage.removeItem('qgen_result');
          }}>
            Analyze Another Sequence
          </button>
        </motion.div>
      )}

      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </motion.div>
  );
}
