import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Book, Code, Shield, Zap, FileText, ChevronRight, Search, Copy, Check } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const SECTIONS = [
  { id: 'quickstart', icon: Zap, title: 'Quick Start', desc: 'Get up and running in under 2 minutes', content: `## Quick Start Guide\n\n### 1. Open TrueCost AI\nNavigate to the dashboard at truecost.ai/dashboard\n\n### 2. Paste Your Agreement\nCopy-paste any financial agreement text into the input panel.\n\n### 3. Click Analyze\nHit the "Analyze Agreement" button and wait ~5 seconds.\n\n### 4. Review Results\nExplore your risk score, cost breakdown, hidden charges, and AI summary.` },
  { id: 'analysis', icon: FileText, title: 'Understanding Results', desc: 'How to read your analysis report', content: `## Understanding Your Analysis\n\n### Risk Score (0-100)\n- **0-30**: Low Risk — Fair terms, reasonable charges\n- **31-60**: Medium Risk — Some concerning clauses detected\n- **61-100**: High Risk — Significant hidden charges or predatory terms\n\n### Cost Breakdown\nShows the split between principal, interest, and fees as a percentage.\n\n### Hidden Charges\nLists every charge detected that wasn't prominently disclosed.\n\n### AI Summary\nPlain English explanation of what the agreement means for you.` },
  { id: 'api-docs', icon: Code, title: 'API Reference', desc: 'Integrate TrueCost AI into your apps', content: `## API Reference\n\n### Endpoint\nPOST https://api.truecost.ai/v1/analyze\n\n### Headers\nAuthorization: Bearer YOUR_API_KEY\nContent-Type: application/json\n\n### Request Body\n{\n  "text": "Your agreement text here...",\n  "language": "en",\n  "detail_level": "full"\n}\n\n### Response\n{\n  "risk_score": 72,\n  "summary": "...",\n  "hidden_charges": [...],\n  "cost_breakdown": {...}\n}` },
  { id: 'security', icon: Shield, title: 'Security & Privacy', desc: 'How we protect your data', content: `## Security & Privacy\n\n### Zero-Storage Architecture\nAll analysis happens in-memory. No data is persisted to disk.\n\n### Encryption\nAll traffic encrypted with TLS 1.3. API keys rotated every 90 days.\n\n### Compliance\n- GDPR compliant\n- SOC 2 Type II certified\n- Data processed in Indian data centers only\n\n### No Training on Your Data\nYour financial documents are never used for AI model training.` },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('quickstart');
  const [copied, setCopied] = useState(false);
  const section = SECTIONS.find((s) => s.id === activeSection);
  const copyCode = (text) => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 40px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#14B8A6', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Documentation</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Documentation</motion.h1>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '32px' }}>
        {/* Sidebar */}
        <nav style={{ position: 'sticky', top: '96px', alignSelf: 'start', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            const active = s.id === activeSection;
            return (
              <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                background: active ? 'rgba(108,99,255,0.08)' : 'transparent',
                border: 'none',
                borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.2s',
              }}>
                <Icon size={18} color={active ? '#6C63FF' : 'var(--text-muted)'} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 600, color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{s.title}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{s.desc}</div>
                </div>
              </button>
            );
          })}
        </nav>
        {/* Content */}
        <motion.div key={activeSection} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
          style={{ padding: '32px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
            {section.content.split('\n').map((line, i) => {
              if (line.startsWith('## ')) return <h2 key={i} style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: i > 0 ? '32px' : 0, marginBottom: '16px' }}>{line.replace('## ', '')}</h2>;
              if (line.startsWith('### ')) return <h3 key={i} style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '24px', marginBottom: '8px' }}>{line.replace('### ', '')}</h3>;
              if (line.startsWith('- **')) { const parts = line.replace('- **', '').split('**'); return <div key={i} style={{ paddingLeft: '16px', marginBottom: '6px' }}>• <strong style={{ color: 'var(--text-primary)' }}>{parts[0]}</strong>{parts[1]}</div>; }
              if (line.startsWith('- ')) return <div key={i} style={{ paddingLeft: '16px', marginBottom: '4px' }}>• {line.replace('- ', '')}</div>;
              if (line.startsWith('{') || line.startsWith('}') || line.includes(':')) {
                if (line.includes('"') && (line.includes('{') || line.includes(':'))) {
                  return <code key={i} style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#A78BFA', padding: '2px 0' }}>{line}</code>;
                }
              }
              if (line.trim() === '') return <br key={i} />;
              return <p key={i} style={{ marginBottom: '8px' }}>{line}</p>;
            })}
          </div>
        </motion.div>
      </section>
      <style>{`@media(max-width:800px){section:last-of-type{grid-template-columns:1fr!important;}nav{position:static!important;flex-direction:row!important;overflow-x:auto!important;}}`}</style>
    </div>
  );
}
