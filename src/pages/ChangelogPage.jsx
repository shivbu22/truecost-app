import { motion } from 'framer-motion';
import { Terminal, Zap, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const RELEASES = [
  { version: 'v2.1.0', date: 'April 10, 2026', type: 'Major', color: '#6C63FF',
    changes: [
      { type: 'feature', icon: Sparkles, text: 'Introduced 3D UI architecture with WebGL rendering for results dashboard.' },
      { type: 'feature', icon: Shield, text: 'Added OCR support for scanned PDF loan documents.' },
      { type: 'improvement', icon: Zap, text: 'Reduced AI analysis latency from 8.2s to 4.5s average.' },
    ]
  },
  { version: 'v2.0.4', date: 'March 28, 2026', type: 'Patch', color: '#00D4AA',
    changes: [
      { type: 'fix', icon: Terminal, text: 'Fixed margin parsing errors for HDFC credit card statements.' },
      { type: 'improvement', icon: CheckCircle2, text: 'Updated Hindi language parsing model parameters.' }
    ]
  },
  { version: 'v2.0.0', date: 'March 15, 2026', type: 'Major', color: '#FF4D6D',
    changes: [
      { type: 'feature', icon: Sparkles, text: 'Launched TrueCost API for enterprise integrations.' },
      { type: 'feature', icon: Zap, text: 'New Risk Scoring algorithm v2.0 encompassing 50+ new factors.' },
      { type: 'feature', icon: Shield, text: 'Added batch processing capabilities for up to 100 agreements.' }
    ]
  },
  { version: 'v1.5.0', date: 'February 2, 2026', type: 'Minor', color: '#FBBF24',
    changes: [
      { type: 'feature', icon: Sparkles, text: 'Added support for 12 regional Indian languages.' },
      { type: 'improvement', icon: Zap, text: 'Enhanced UI with glassmorphism design system.' }
    ]
  }
];

export default function ChangelogPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#6C63FF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Changelog</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>What's New</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Follow the latest updates, improvements, and fixes to TrueCost AI.</motion.p>
      </section>

      <section style={{ padding: '0 32px 100px', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {RELEASES.map((release, i) => (
          <motion.div key={release.version} {...f(i * 0.1)} style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, auto) 1fr', gap: '32px' }}>
            {/* Left Timeline */}
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{release.version}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '4px' }}>{release.date}</div>
              <div style={{ marginTop: '12px', padding: '4px 10px', borderRadius: 'var(--radius-full)', background: `${release.color}15`, border: `none`, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 600, color: release.color }}>{release.type}</div>
            </div>
            {/* Right Content */}
            <div style={{ padding: '24px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {release.changes.map((change, j) => {
                  const Icon = change.icon;
                  return (
                    <div key={j} style={{ display: 'flex', gap: '12px' }}>
                      <div style={{ marginTop: '2px', color: release.color }}><Icon size={16} /></div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {change.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </section>
      <style>{`@media(max-width:600px){section>div{grid-template-columns:1fr!important;gap:16px!important;}section>div>div:first-child{text-align:left!important;align-items:flex-start!important;flex-direction:row!important;gap:12px!important;}section>div>div:first-child>div:nth-child(2){margin-top:2px!important;}section>div>div:first-child>div:nth-child(3){margin-top:0!important;}}`}</style>
    </div>
  );
}
