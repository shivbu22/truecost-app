import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Briefcase } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const JOBS = [
  { title: 'Senior AI Engineer', dept: 'Engineering', location: 'Bangalore / Remote', type: 'Full-time' },
  { title: 'Frontend Developer (React/WebGL)', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { title: 'Financial Analyst / Legal Reviewer', dept: 'Operations', location: 'Bangalore', type: 'Full-time' },
  { title: 'Product Marketing Manager', dept: 'Marketing', location: 'Bangalore / Remote', type: 'Full-time' },
];

export default function CareersPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#FF4D6D', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Careers</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Join Our Mission</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Help us bring radical transparency to the financial industry using AI.</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '24px' }}>Open Positions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {JOBS.map((job, i) => (
            <motion.a key={i} href="mailto:careers@truecost.ai" {...f(i * 0.1)} whileHover={{ x: 4, background: 'var(--surface-2)' }} style={{ textDecoration: 'none', padding: '24px', background: 'var(--surface-1)', borderRadius: 'var(--radius-lg)', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.2s' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>{job.title}</h3>
                <div style={{ display: 'flex', gap: '16px', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Briefcase size={14} />{job.dept} • {job.type}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} />{job.location}</span>
                </div>
              </div>
              <div style={{ color: '#6C63FF' }}><ArrowRight size={20} /></div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
