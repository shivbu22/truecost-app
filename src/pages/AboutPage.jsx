import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Target, Heart, Award, Globe, Shield, Sparkles, ArrowRight } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const TEAM = [
  { name: 'Aditya Patel', role: 'Founder & CEO', emoji: '👨‍💻', desc: 'Ex-Goldman Sachs. IIT Bombay CS graduate. Passionate about financial inclusion.' },
  { name: 'Sneha Krishnan', role: 'CTO', emoji: '👩‍💻', desc: 'Former ML lead at Razorpay. Stanford NLP researcher. Built AI systems used by 100M+ users.' },
  { name: 'Rohan Mehta', role: 'Head of Product', emoji: '🧑‍🎨', desc: 'Ex-Flipkart design lead. Believes in making complex financial data beautiful and accessible.' },
  { name: 'Dr. Kavita Singh', role: 'Head of AI Research', emoji: '👩‍🔬', desc: 'PhD in Financial NLP from IISc. Published 20+ papers on predatory lending detection.' },
];

const VALUES = [
  { icon: Shield, title: 'Transparency First', desc: 'We exist to make the opaque transparent. Every feature we build serves this mission.' },
  { icon: Heart, title: 'User Empowerment', desc: 'We believe every borrower deserves to understand exactly what they\'re signing.' },
  { icon: Globe, title: 'India-First', desc: 'Built for India\'s 400M+ borrowers. Designed for the financial products they use daily.' },
  { icon: Target, title: 'Relentless Accuracy', desc: '99.5% accuracy isn\'t good enough. We push for perfection in every analysis.' },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A855F7', textTransform: 'uppercase', letterSpacing: '0.1em' }}>About Us</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>
          Making Financial Agreements<br />Transparent for 1.4 Billion Indians
        </motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-secondary)', marginTop: '16px', lineHeight: 1.7 }}>
          We started TrueCost AI because we were tired of seeing people sign agreements they didn't fully understand. Hidden charges, confusing jargon, and predatory terms shouldn't be the norm.
        </motion.p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 32px 80px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', textAlign: 'center' }}>
          {[
            { num: '50K+', label: 'Active Users' }, { num: '2.5M+', label: 'Analyses Done' },
            { num: '₹150Cr+', label: 'Hidden Charges Found' }, { num: '99.5%', label: 'Accuracy' },
          ].map((s, i) => (
            <motion.div key={s.label} {...f(i * 0.1)} style={{ padding: '24px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>{s.num}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <motion.h2 {...f()} style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', textAlign: 'center', marginBottom: '48px' }}>Our Values</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} {...f(i * 0.1)} style={{ padding: '28px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none' }}>
                  <Icon size={24} color="#6C63FF" style={{ marginBottom: '12px' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{v.title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '80px 32px', maxWidth: '1000px', margin: '0 auto' }}>
        <motion.h2 {...f()} style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', textAlign: 'center', marginBottom: '48px' }}>Meet the Team</motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {TEAM.map((m, i) => (
            <motion.div key={m.name} {...f(i * 0.1)} whileHover={{ y: -4 }} style={{ padding: '28px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '2rem' }}>{m.emoji}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{m.name}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#A78BFA', marginBottom: '8px' }}>{m.role}</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 32px', textAlign: 'center' }}>
        <motion.h2 {...f()} style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>Join Our Mission</motion.h2>
        <motion.p {...f(0.1)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '28px' }}>We're hiring! Help us make financial transparency the norm.</motion.p>
        <motion.div {...f(0.2)} style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/careers" style={{ textDecoration: 'none' }}><button className="btn-magnetic"><Sparkles size={16} /> View Open Roles</button></Link>
          <Link to="/contact" style={{ textDecoration: 'none' }}><button className="btn-secondary">Contact Us <ArrowRight size={16} /></button></Link>
        </motion.div>
      </section>
    </div>
  );
}
