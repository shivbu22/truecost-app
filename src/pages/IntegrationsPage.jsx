import { motion } from 'framer-motion';
import { Layers, Zap, Code, Shield } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const APPS = [
  { name: 'Zapier', icon: Zap, desc: 'Connect TrueCost AI to 5,000+ apps. Automate agreement analysis when emails arrive or files are added to Drive.', color: '#FF4A00' },
  { name: 'Salesforce', icon: Layers, desc: 'Analyze contracts directly within Salesforce CRM. Get risk scores on deals instantly.', color: '#00A1E0' },
  { name: 'Slack', icon: Code, desc: 'Send an agreement to a TrueCost AI bot in Slack and receive the summary and risk score in thread.', color: '#4A154B' },
  { name: 'Banking Core API', icon: Shield, desc: 'Direct integration with core banking systems (Finacle, BaNCS) for real-time compliance checks.', color: '#00D4AA' }
];

export default function IntegrationsPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Integrations</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Connect Your Workflow</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>TrueCost AI plugs seamlessly into the tools your team already uses.</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {APPS.map((app, i) => {
          const Icon = app.icon;
          return (
            <motion.div key={i} {...f(i * 0.1)} style={{ padding: '32px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: `${app.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <Icon size={24} color={app.color} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>{app.name}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, marginBottom: '24px' }}>{app.desc}</p>
              <button className="btn-magnetic" style={{ padding: '8px 16px', fontSize: '0.8125rem' }}>Coming Soon</button>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
