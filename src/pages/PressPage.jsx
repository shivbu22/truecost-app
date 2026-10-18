import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const NEWS = [
  { source: 'TechCrunch', date: 'March 15, 2026', title: 'TrueCost AI raises $5M Seed to bring transparency to Indian consumer finance', link: '#' },
  { source: 'The Economic Times', date: 'February 28, 2026', title: 'How an AI startup is exposing hidden charges in BNPL schemes', link: '#' },
  { source: 'Mint', date: 'January 10, 2026', title: 'TrueCost AI launches public API, partners with 3 major NBFCs for compliance checking', link: '#' },
];

export default function PressPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#14B8A6', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Press & Media</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>In the News</motion.h1>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {NEWS.map((item, i) => (
          <motion.a key={i} href={item.link} target="_blank" rel="noreferrer" {...f(i * 0.1)} whileHover={{ x: 6, background: 'var(--surface-2)' }} style={{ padding: '24px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textDecoration: 'none', transition: 'background 0.2s' }}>
            <div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 700, color: '#00D4AA' }}>{item.source}</span>
                <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{item.date}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>{item.title}</h3>
            </div>
            <div style={{ color: 'var(--text-muted)' }}><ArrowUpRight size={20} /></div>
          </motion.a>
        ))}
        <motion.div {...f(0.4)} style={{ marginTop: '40px', padding: '32px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>Media Inquiries</h3>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>For press hits, brand assets, or founder interview requests.</p>
          <a href="mailto:press@truecost.ai" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: '#6C63FF', textDecoration: 'none', fontWeight: 600 }}>press@truecost.ai</a>
        </motion.div>
      </section>
    </div>
  );
}
