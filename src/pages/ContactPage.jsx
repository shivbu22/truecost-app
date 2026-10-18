import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const handle = (e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); };
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#00D4AA', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Contact</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Get in Touch</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Have questions? We'd love to hear from you.</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '40px' }}>
        {/* Info Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { icon: Mail, title: 'Email', info: 'hello@truecost.ai', sub: 'We reply within 24 hours' },
            { icon: Phone, title: 'Phone', info: '+91 80-4567-8900', sub: 'Mon-Fri, 9AM-6PM IST' },
            { icon: MapPin, title: 'Office', info: 'HSR Layout, Bangalore', sub: 'Karnataka, India 560102' },
            { icon: Clock, title: 'Support Hours', info: '24/7 for Pro users', sub: 'Business hours for Free tier' },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div key={c.title} {...f(i * 0.1)} style={{ padding: '20px', background: 'var(--surface-1)', borderRadius: 'var(--radius-lg)', border: 'none', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'rgba(108,99,255,0.1)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} color="#6C63FF" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>{c.title}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{c.info}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
        {/* Form */}
        <motion.form {...f(0.2)} onSubmit={handle} style={{ padding: '32px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><MessageSquare size={20} color="#6C63FF" /> Send a Message</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <input className="neuro-input" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ minHeight: 'auto', padding: '12px 16px' }} />
            <input className="neuro-input" placeholder="Email Address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ minHeight: 'auto', padding: '12px 16px' }} />
          </div>
          <input className="neuro-input" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} style={{ minHeight: 'auto', padding: '12px 16px' }} />
          <textarea className="neuro-input" placeholder="Your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ minHeight: '160px' }} />
          <button type="submit" className="btn-magnetic" style={{ justifyContent: 'center' }}>
            <Send size={16} /> {sent ? '✓ Message Sent!' : 'Send Message'}
          </button>
        </motion.form>
      </section>
      <style>{`@media(max-width:800px){section>div:last-child{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
