import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Upload, Cpu, BarChart3, Shield, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const STEPS = [
  { num: '01', icon: Upload, title: 'Paste Your Agreement', desc: 'Copy the full text of any financial agreement — loan documents, BNPL terms, credit card agreements, insurance policies, or EMI schedules. Our smart parser handles all formats.', features: ['Supports plain text, PDF text, and structured data', 'Auto-detects agreement type and language', 'Works with Hindi and English documents', 'No file upload needed — just paste and go'], color: '#6C63FF' },
  { num: '02', icon: Cpu, title: 'AI Deep Analysis', desc: 'Our multi-model AI pipeline (Claude 3.5 + proprietary NLP) reads every clause, calculates true costs, identifies hidden charges, and scores risk factors in under 5 seconds.', features: ['Semantic understanding of legal language', 'Cross-references 10,000+ known fee patterns', 'Calculates effective APR including all charges', 'Identifies predatory lending indicators'], color: '#00D4AA' },
  { num: '03', icon: BarChart3, title: 'Visual Results Dashboard', desc: 'Get a comprehensive breakdown with interactive charts showing exactly where your money goes — principal, interest, fees, and hidden charges all visualized clearly.', features: ['Animated cost breakdown charts', 'Hidden charges listed with exact amounts', 'Comparative benchmarks against market rates', 'Plain English summary anyone can understand'], color: '#FBBF24' },
  { num: '04', icon: Shield, title: 'Risk Score & Recommendations', desc: 'Receive a 0-100 risk score with detailed factor analysis. Our AI provides specific recommendations on clauses to negotiate or red flags to watch out for.', features: ['Multi-factor risk assessment (5 dimensions)', 'Specific clause-level recommendations', 'Comparison against industry benchmarks', 'Exportable PDF report for advisors'], color: '#FF4D6D' },
];

export default function HowItWorksPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 80px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#00D4AA', textTransform: 'uppercase', letterSpacing: '0.1em' }}>How It Works</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>
          From Paste to Insight in 4 Steps
        </motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6 }}>
          No signup, no credit card, no technical knowledge required. Just paste and understand.
        </motion.p>
      </section>

      <section style={{ padding: '0 32px 100px', maxWidth: '900px', margin: '0 auto' }}>
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div key={step.num} {...f(i * 0.1)} style={{
              display: 'grid', gridTemplateColumns: '80px 1fr', gap: '32px',
              padding: '40px 0', borderBottom: i < STEPS.length - 1 ? 'none' : 'none',
            }}>
              <div>
                <div style={{
                  width: '64px', height: '64px', borderRadius: 'var(--radius-lg)',
                  background: `${step.color}12`, border: `none`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                }}>
                  <Icon size={28} color={step.color} />
                  <span style={{
                    position: 'absolute', top: '-8px', right: '-8px',
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: step.color, color: 'white',
                    fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{step.num}</span>
                </div>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{step.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>{step.desc}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {step.features.map((feat) => (
                    <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={14} color={step.color} style={{ marginTop: '2px', flexShrink: 0 }} /> {feat}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 32px', textAlign: 'center', background: 'var(--bg-main)' }}>
        <motion.h2 {...f()} style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>Ready to Try?</motion.h2>
        <motion.p {...f(0.1)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '28px' }}>
          Takes less than 30 seconds. No signup required.
        </motion.p>
        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <motion.button {...f(0.2)} className="btn-magnetic" style={{ padding: '14px 36px', fontSize: '1rem' }}>
            <Sparkles size={18} /> Try It Free Now <ArrowRight size={16} />
          </motion.button>
        </Link>
      </section>
    </div>
  );
}
