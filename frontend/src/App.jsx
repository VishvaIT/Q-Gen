import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Activity, Dna, Cpu, GitBranch, ShieldAlert, FlaskConical, LayoutTemplate } from 'lucide-react';
import Home from './pages/Home';
import DNAAnalysis from './pages/DNAAnalysis';
import QuantumDashboard from './pages/QuantumDashboard';
import MutationDetection from './pages/MutationDetection';
import GuideRNAGeneration from './pages/GuideRNAGeneration';
import OffTargetPrediction from './pages/OffTargetPrediction';
import CorrectionSimulation from './pages/CorrectionSimulation';
import ResearchWorkflow from './pages/ResearchWorkflow';

function App() {
  return (
    <Router>
      <nav className="glass-navbar">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '1.2rem' }}>
          <Activity color="#38bdf8" />
          <span className="gradient-text">Q-GEN</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" end><LayoutTemplate size={18} /> Home</NavLink>
          <NavLink to="/analysis"><Dna size={18} /> DNA Analysis</NavLink>
          <NavLink to="/quantum"><Cpu size={18} /> Quantum</NavLink>
          <NavLink to="/mutations"><Activity size={18} /> Mutations</NavLink>
          <NavLink to="/guiderna"><GitBranch size={18} /> Guide RNA</NavLink>
          <NavLink to="/offtarget"><ShieldAlert size={18} /> Off-Target</NavLink>
          <NavLink to="/simulation"><FlaskConical size={18} /> Simulation</NavLink>
          <NavLink to="/workflow"><LayoutTemplate size={18} /> Workflow</NavLink>
        </div>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analysis" element={<DNAAnalysis />} />
          <Route path="/quantum" element={<QuantumDashboard />} />
          <Route path="/mutations" element={<MutationDetection />} />
          <Route path="/guiderna" element={<GuideRNAGeneration />} />
          <Route path="/offtarget" element={<OffTargetPrediction />} />
          <Route path="/simulation" element={<CorrectionSimulation />} />
          <Route path="/workflow" element={<ResearchWorkflow />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
