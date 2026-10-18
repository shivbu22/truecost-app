import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Copy, Check, Key, Globe, Zap, Lock } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const ENDPOINTS = [
  { method: 'POST', path: '/v1/analyze', desc: 'Analyze a financial agreement', color: '#22C55E',
    request: `curl -X POST https://api.truecost.ai/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Loan agreement text here...",
    "detail_level": "full"
  }'`,
    response: `{
  "status": "success",
  "risk_score": 72,
  "risk_level": "High",
  "summary": "This loan carries a 24% effective APR with 7 hidden charges...",
  "total_hidden_charges": 3741,
  "hidden_charges": [
    { "name": "Processing Fee", "amount": 1500, "type": "one-time" },
    { "name": "Insurance Premium", "amount": 899, "type": "annual" }
  ],
  "cost_breakdown": {
    "principal": 65,
    "interest": 25,
    "fees": 10
  }
}` },
  { method: 'POST', path: '/v1/batch', desc: 'Analyze multiple agreements', color: '#6C63FF',
    request: `curl -X POST https://api.truecost.ai/v1/batch \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{ "texts": ["agreement1...", "agreement2..."] }'`,
    response: `{ "status": "success", "results": [...], "batch_id": "bt_abc123" }` },
  { method: 'GET', path: '/v1/status/:id', desc: 'Check batch analysis status', color: '#FBBF24',
    request: `curl https://api.truecost.ai/v1/status/bt_abc123 \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
    response: `{ "batch_id": "bt_abc123", "status": "completed", "progress": 100 }` },
];

function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ position: 'relative', background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-md)', padding: '16px', marginTop: '8px', overflow: 'auto' }}>
      <button onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        style={{ position: 'absolute', top: '8px', right: '8px', width: '28px', height: '28px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-2)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: copied ? '#22C55E' : 'var(--text-muted)', cursor: 'pointer' }}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: '#A78BFA', lineHeight: 1.6, margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{code}</pre>
    </div>
  );
}

export default function APIPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#06B6D4', textTransform: 'uppercase', letterSpacing: '0.1em' }}>API Reference</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>REST API</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Integrate TrueCost AI analysis into your applications.</motion.p>
      </section>

      {/* Info cards */}
      <section style={{ padding: '0 32px 40px', maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {[
          { icon: Globe, label: 'Base URL', value: 'api.truecost.ai/v1' },
          { icon: Key, label: 'Auth', value: 'Bearer Token' },
          { icon: Zap, label: 'Rate Limit', value: '100 req/min' },
          { icon: Lock, label: 'Encryption', value: 'TLS 1.3' },
        ].map((info, i) => {
          const Icon = info.icon;
          return (
            <motion.div key={info.label} {...f(i * 0.08)} style={{ padding: '16px 20px', background: 'var(--surface-1)', borderRadius: 'var(--radius-lg)', border: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon size={18} color="#6C63FF" />
              <div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{info.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--text-primary)', fontWeight: 600 }}>{info.value}</div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Endpoints */}
      <section style={{ padding: '0 32px 100px', maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {ENDPOINTS.map((ep, i) => (
          <motion.div key={ep.path} {...f(i * 0.1)} style={{ background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ padding: '3px 10px', borderRadius: 'var(--radius-sm)', background: `${ep.color}18`, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 700, color: ep.color }}>{ep.method}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9375rem', color: 'var(--text-primary)', fontWeight: 600 }}>{ep.path}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{ep.desc}</span>
            </div>
            <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Request</span>
                <CodeBlock code={ep.request} />
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Response</span>
                <CodeBlock code={ep.response} />
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
