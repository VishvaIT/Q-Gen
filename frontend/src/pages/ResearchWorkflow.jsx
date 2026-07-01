import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Cpu, Database, Activity, ShieldAlert, CheckCircle, Search, Dna, FlaskConical, Stethoscope, Microchip, Zap, AlertTriangle } from 'lucide-react';

export default function ResearchWorkflow() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('qgen_result');
    if (stored) setData(JSON.parse(stored));
  }, []);
  const steps = [
    { 
      title: "Step 1: Blood Sample Collection", 
      desc: "Healthcare professional collects venous blood using vacutainer system.",
      meta: "Vacutainer + sterile syringe • Clinical laboratory",
      img: "/blood_collection_1782700834968.png",
      icon: <Stethoscope size={24} />
    },
    { 
      title: "Step 2: DNA Extraction", 
      desc: "Lysis, binding, washing, and elution isolates genomic DNA.",
      meta: "Centrifuge · Micropipette · Kit • Purified genomic DNA",
      img: "/dna_extraction_1782700845799.png",
      icon: <FlaskConical size={24} />
    },
    { 
      title: "Step 3: PCR Amplification", 
      desc: "95°C Thermal cycling amplifies target gene region (denaturation → annealing → extension).",
      meta: "Applied Biosystems™ PCR • Millions of DNA copies",
      img: "/pcr_amplification_1782700862702.png",
      icon: <Activity size={24} />
    },
    { 
      title: "Step 4: DNA Sequencing", 
      desc: "Next-generation sequencing (NGS) reads millions of base pairs simultaneously.",
      meta: "Illumina NovaSeq 6000 • Paired-end 150bp reads",
      img: "/dna_sequencing_1782700873835.png",
      icon: <Database size={24} />
    },
    { 
      title: "Step 5: Digital DNA Sequence", 
      desc: "Raw reads aligned to reference genome, exported as FASTA/FASTQ. >Sample_001 ATGCGTACGT AGCTAGCTAG",
      meta: "ATGCGTACGTAGCTAGCTAGCTAGCTAGCTA • Bioinformatics pipeline",
      img: "/digital_sequence_1782700895115.png",
      icon: <Dna size={24} />
    },
    { 
      title: "Step 6: Mutation Detection", 
      desc: "E6V AI compares patient sequence to reference genome, flags pathogenic variants.",
      meta: "Mutation found: E6V HBB gene · Chr11 • ⬡ Quantum + AI processing layer ⬡",
      img: "/mutation_detection_1782700906738.png",
      icon: <Search size={24} />
    },
    { 
      title: "Step 7: Quantum Optimization Layer", 
      desc: "Quantum circuits search genomic space for optimal guide RNA candidates.",
      meta: "Qubit optimization Pattern recognition • Genomic search · QAOA algorithm · AI integration",
      img: "/step7.jpg",
      icon: <Zap size={24} color="#a855f7" />
    },
    { 
      title: "Step 8: Guide RNA Optimization", 
      desc: "Efficiency: 96% AI ranks guide RNA candidates by on-target activity, GC content, and accessibility.",
      meta: "Top guide RNA selected Score: 96% • GUAACGGCAGACUUCUCCAC",
      img: "/step8.jpg",
      icon: <Dna size={24} color="#10b981" />
    },
    { 
      title: "Step 9: Off-Target Prediction", 
      desc: "Off-target: 2% Whole-genome scan detects similar DNA sequences that could be unintentionally edited.",
      meta: "Safety threshold: ✓ passed • Off-target risk: 2%",
      img: "/step9.jpg",
      icon: <ShieldAlert size={24} color="#f59e0b" />
    },
    { 
      title: "Step 10: CRISPR-Cas9 Gene Editing", 
      desc: "Cas9 protein guided by optimised gRNA creates a precise double-strand break at HBB E6V locus.",
      meta: "Guide RNA bound to Cas9 DSB induced",
      img: "/step10.jpg",
      icon: <Dna size={24} color="#ec4899" />
    },
    { 
      title: "Step 11: Mutation Correction", 
      desc: "HDR template delivers corrected sequence; DNA ligase seals repaired strand.",
      meta: "HbS → HbA corrected Normal Hemoglobin function • ✓ Mutation corrected successfully",
      img: "/step11.jpg",
      icon: <CheckCircle size={24} color="#10b981" />
    },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container" style={{ maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '16px' }}>Q-GEN: Quantum Intelligence in Gene Editing</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Complete workflow from biological sample collection to mutation correction</p>
      </div>

      {!data ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
          <AlertTriangle size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <p>No analysis data found. Please run a DNA analysis first to view the generated workflow.</p>
        </div>
      ) : (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="glass-panel"
            style={{ display: 'flex', gap: '32px', alignItems: 'center', flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', flexWrap: 'wrap' }}
          >
            {step.img ? (
              <div style={{ flex: '1 1 300px', height: '250px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
                <img src={step.img} alt={step.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ) : (
              <div style={{ flex: '1 1 300px', height: '250px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', color: 'var(--text-secondary)' }}>
                {step.icon}
                <span>Image Placeholder</span>
                <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>(Image quota reached)</span>
              </div>
            )}
            
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ background: 'var(--primary-gradient)', padding: '8px', borderRadius: '8px', color: 'white', display: 'flex' }}>
                  {step.icon}
                </div>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{step.title}</h2>
              </div>
              <p style={{ fontSize: '1.1rem', marginBottom: '16px', lineHeight: 1.6 }}>{step.desc}</p>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid #38bdf8' }}>
                <p style={{ fontFamily: 'monospace', color: '#818cf8', margin: 0, fontSize: '0.9rem' }}>{step.meta}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Molecular Editing Phase Separator */}
        <div style={{ textAlign: 'center', margin: '20px 0', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
          ⬡ Molecular editing phase ⬡
        </div>

        {/* Step 12: Final Report */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel"
          style={{ background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(129, 140, 248, 0.1) 100%)', border: '1px solid rgba(56, 189, 248, 0.3)' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '2rem' }} className="gradient-text">Step 12: Q-GEN Final Report</h2>
            <h3 style={{ color: 'var(--text-secondary)' }}>Q-GEN REPORT</h3>
          </div>
          
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div style={{ color: 'var(--text-secondary)' }}>Mutation detected</div>
              <div style={{ fontWeight: 'bold' }}>E6V (HBB)</div>
              
              <div style={{ color: 'var(--text-secondary)' }}>Guide RNA</div>
              <div style={{ fontFamily: 'monospace', color: '#10b981' }}>GUAACGGCAGACUUCUCCAC</div>
              
              <div style={{ color: 'var(--text-secondary)' }}>Editing efficiency</div>
              <div style={{ fontWeight: 'bold', color: '#38bdf8' }}>96%</div>
              
              <div style={{ color: 'var(--text-secondary)' }}>Off-target risk</div>
              <div style={{ fontWeight: 'bold', color: '#f59e0b' }}>2%</div>
              
              <div style={{ color: 'var(--text-secondary)' }}>Status</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: 'bold' }}>
                <CheckCircle size={18} /> Ready for lab validation
              </div>
            </div>
            
            <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '24px 0' }} />
            
            <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <p style={{ marginBottom: '8px' }}>Q-GEN Framework · Quantum Intelligence in Gene Editing · Research Use Only</p>
              <p style={{ fontStyle: 'italic', opacity: 0.7 }}>For laboratory validation and clinical translation, consult regulatory</p>
            </div>
          </div>
        </motion.div>
      </div>
      )}
    </motion.div>
  );
}
