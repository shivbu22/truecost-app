import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Shield, Eye, Clock, Zap, TrendingUp, BarChart3,
  FileText, Lock, Globe, CheckCircle2, ArrowRight, Star,
  ChevronDown, Users, Building, Award
} from 'lucide-react';
import Text3DFlip from '../components/Text3DFlip';
import MagneticButton from '../components/MagneticButton';
import { useMouseParallax } from '../hooks/useMouseParallax';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const FEATURES = [
  { icon: Shield, title: 'Risk Scoring', desc: 'AI grades every agreement from Low → High risk with detailed factor analysis.', color: '#6C63FF' },
  { icon: Eye, title: 'Hidden Charges', desc: 'Detects processing fees, insurance charges, GST, and penalties most miss.', color: '#FF4D6D' },
  { icon: BarChart3, title: 'Cost Breakdown', desc: 'Visual chart splitting principal, interest, and fee components clearly.', color: '#00D4AA' },
  { icon: Clock, title: 'Under 5 Seconds', desc: 'Paste and get results instantly. No signup, no credit card, no waiting.', color: '#FBBF24' },
  { icon: Lock, title: '100% Private', desc: 'Your data never stored. Analysis runs in-memory and is deleted instantly.', color: '#A855F7' },
  { icon: Globe, title: 'India-First', desc: 'Built for Indian financial products — BNPL, personal loans, credit cards.', color: '#14B8A6' },
];

const STEPS = [
  { num: '01', title: 'Paste Agreement', desc: 'Copy-paste any loan, BNPL, or credit card terms into the analyzer.' },
  { num: '02', title: 'AI Analysis', desc: 'Our AI reads every clause, calculates true cost, and spots hidden charges.' },
  { num: '03', title: 'Get Results', desc: 'View risk score, cost breakdown, hidden charges, and plain English summary.' },
];

const PRICING = [
  { name: 'Free', price: '₹0', period: '/forever', features: ['5 analyses/month', 'Basic risk scoring', 'Cost breakdown', 'Email support'], cta: 'Start Free', popular: false },
  { name: 'Pro', price: '₹499', period: '/month', features: ['Unlimited analyses', 'Advanced AI model', 'Batch processing', 'API access', 'Priority support', 'Export PDF reports'], cta: 'Start Pro', popular: true },
  { name: 'Enterprise', price: '₹1,499', period: '/month', features: ['Everything in Pro', 'Custom integrations', 'Team collaboration', 'Dedicated account manager', 'SLA guarantee', 'Audit compliance tools'], cta: 'Contact Sales', popular: false },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'Chartered Accountant', quote: 'TrueCost AI saved my clients over ₹12 lakhs in hidden charges last quarter alone. Absolutely essential.', avatar: '👩‍💼' },
  { name: 'Rahul Verma', role: 'Startup Founder', quote: 'I was about to sign a loan with 47% effective APR. TrueCost caught it in 3 seconds. Game changer.', avatar: '👨‍💻' },
  { name: 'Anjali Desai', role: 'Financial Advisor', quote: 'The risk scoring is incredibly accurate. Better than any tool I\'ve used in 15 years of practice.', avatar: '👩‍🏫' },
  { name: 'Vikram Singh', role: 'MBA Student', quote: 'Used it for my thesis on BNPL predatory lending. The hidden charges radar is next level.', avatar: '🧑‍🎓' },
];

const FAQS = [
  { q: 'Is TrueCost AI really free?', a: 'Yes! Our free tier gives you 5 analyses per month at no cost, forever. No credit card required.' },
  { q: 'Is my financial data safe?', a: 'Absolutely. We don\'t store any data. All analysis happens in-memory and is deleted immediately after showing results.' },
  { q: 'What types of agreements can I analyze?', a: 'Personal loans, home loans, BNPL terms, credit card agreements, insurance policies, and any financial document with fees and charges.' },
  { q: 'How accurate is the AI analysis?', a: 'Our AI has been trained on thousands of Indian financial documents and achieves 95%+ accuracy in detecting hidden charges.' },
  { q: 'Can I use TrueCost AI for my business?', a: 'Yes! Our Pro and Enterprise plans offer API access, batch processing, and team collaboration features.' },
];

const PARTNERS = ['HDFC Bank', 'SBI', 'Bajaj Finserv', 'ICICI', 'Paytm', 'PhonePe'];

export default function HomePage() {
  const parallax = useMouseParallax(0.3);

  return (
    <div style={{ overflow: 'hidden' }}>
      {/* ━━━ HERO ━━━ */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '120px 32px 80px',
        position: 'relative',
      }}>
        {/* Background elements */}
        <div className="mesh-gradient-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
        <div className="noise-overlay" />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px' }}>
          {/* Badge */}
          <motion.div {...fadeUp()} style={{ marginBottom: '24px' }}>
            <span style={{
              padding: '6px 18px', borderRadius: 'var(--radius-full)',
              background: 'rgba(108, 99, 255, 0.08)', border: 'none',
              fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: '#A78BFA', fontWeight: 600,
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E', animation: 'pulse 2s infinite' }} />
              Trusted by 50,000+ users across India
            </span>
          </motion.div>

          {/* 3D Headline */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '20px',
          }}>
            <Text3DFlip
              text="Build Smarter."
              delay={0.3}
              stagger={0.03}
              style={{ color: 'var(--text-primary)' }}
            />
            <br />
            <Text3DFlip
              text="Launch Faster "
              delay={0.8}
              stagger={0.03}
              style={{ color: 'var(--text-primary)' }}
            />
            <Text3DFlip
              text="with AI."
              delay={1.2}
              stagger={0.04}
              style={{
                color: 'var(--primary)',
              }}
            />
          </h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.5)}
            style={{
              fontFamily: 'var(--font-body)', fontSize: '1.125rem', color: 'var(--text-secondary)',
              maxWidth: '600px', margin: '0 auto 36px', lineHeight: 1.7,
            }}
          >
            Instantly decode any loan, BNPL, or credit-card agreement. Our AI reveals hidden fees, calculates true cost, and scores risk — in under 5 seconds.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.7)} style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <MagneticButton style={{ padding: '14px 32px', fontSize: '1rem' }}>
                <Sparkles size={18} /> Analyze Free Now
              </MagneticButton>
            </Link>
            <Link to="/how-it-works" style={{ textDecoration: 'none' }}>
              <motion.button
                className="btn-secondary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{ padding: '14px 28px', fontSize: '1rem' }}
              >
                See How It Works <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>

          {/* Partners */}
          <motion.div {...fadeUp(0.9)} style={{ marginTop: '60px' }}>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px',
            }}>
              Trusted by teams analyzing products from
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', opacity: 0.4 }}>
              {PARTNERS.map((p) => (
                <span key={p} style={{
                  fontFamily: 'var(--font-display)', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-secondary)',
                }}>
                  {p}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ position: 'absolute', bottom: '32px', zIndex: 2 }}
        >
          <ChevronDown size={24} color="var(--text-muted)" />
        </motion.div>
      </section>

      {/* ━━━ FEATURES ━━━ */}
      <section style={{ padding: '100px 32px', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div {...fadeUp()} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#6C63FF',
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>
            Powerful Features
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800,
            color: 'var(--text-primary)', marginTop: '8px',
          }}>
            Powerful Features for Modern Teams
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)',
            maxWidth: '550px', margin: '12px auto 0',
          }}>
            Everything you need to understand financial agreements at scale.
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px',
        }}>
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                {...fadeUp(i * 0.08)}
                whileHover={{ y: -6 }}
                className="glass-card"
                style={{
                  padding: '28px',
                  cursor: 'default',
                }}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                  background: `${f.color}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px', border: `none`,
                }}>
                  <Icon size={20} color={f.color} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  {f.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section style={{
        padding: '100px 32px',
        background: 'linear-gradient(180deg, rgba(108, 99, 255, 0.03) 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div {...fadeUp()} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#00D4AA',
              textTransform: 'uppercase', letterSpacing: '0.1em',
            }}>
              3 Simple Steps
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800,
              color: 'var(--text-primary)', marginTop: '8px',
            }}>
              Deployment in Minutes. Not Days.
            </h2>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                {...fadeUp(i * 0.12)}
                whileHover={{ x: 8 }}
                className="glass-card"
                style={{
                  display: 'flex', alignItems: 'center', gap: '32px',
                  padding: '32px',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800,
                  background: 'linear-gradient(135deg, #6C63FF, #A855F7)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  flexShrink: 0, width: '80px',
                }}>
                  {step.num}
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ PRICING ━━━ */}
      <section style={{ padding: '100px 32px', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div {...fadeUp()} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Pricing
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
            Flexible Plans for Every Scale
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '12px auto 0' }}>
            Start free. Upgrade when you're ready. No hidden charges (ironic, right?).
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
          {PRICING.map((plan, i) => (
            <motion.div
              key={plan.name}
              {...fadeUp(i * 0.1)}
              whileHover={{ y: -8 }}
              className="glass-card"
              style={{
                padding: '32px',
                position: 'relative',
                display: 'flex', flexDirection: 'column',
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: '-12px', right: '20px',
                  padding: '4px 16px', borderRadius: 'var(--radius-full)',
                  background: 'var(--primary)',
                  fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700, color: 'white',
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                }}>
                  Most Popular
                </div>
              )}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {plan.name}
              </h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {plan.price}
                </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  {plan.period}
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={16} color={plan.popular ? '#6C63FF' : 'var(--accent)'} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={plan.name === 'Enterprise' ? '/contact' : '/dashboard'} style={{ textDecoration: 'none' }}>
                <button className={plan.popular ? 'btn-magnetic' : 'btn-secondary'} style={{ width: '100%', justifyContent: 'center', padding: '12px 24px' }}>
                  {plan.cta} <ArrowRight size={16} />
                </button>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ━━━ TESTIMONIALS ━━━ */}
      <section style={{
        padding: '100px 32px',
        background: 'linear-gradient(180deg, rgba(108, 99, 255, 0.03) 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div {...fadeUp()} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#A855F7', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Testimonials
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '8px' }}>
              Loved by Visionaries
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {TESTIMONIALS.map((t, i) => (
                <motion.div
                key={t.name}
                {...fadeUp(i * 0.1)}
                whileHover={{ y: -4 }}
                className="glass-card"
                style={{ padding: '28px' }}
              >
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#FBBF24" color="#FBBF24" />)}
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px', fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ FAQ ━━━ */}
      <section style={{ padding: '100px 32px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.div {...fadeUp()} style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Frequently Asked Questions
          </h2>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {FAQS.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} delay={i * 0.08} />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ padding: '60px 32px', borderTop: 'none', borderBottom: 'none' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '32px' }}>
          {[
            { icon: Users, num: '50,000+', label: 'Active Users' },
            { icon: FileText, num: '2.5M+', label: 'Agreements Analyzed' },
            { icon: Building, num: '500+', label: 'Companies Trust Us' },
            { icon: Award, num: '99.5%', label: 'Accuracy Rate' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} {...fadeUp(i * 0.1)} style={{ textAlign: 'center' }}>
                <Icon size={24} color="#6C63FF" style={{ marginBottom: '8px' }} />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>{stat.num}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function FAQItem({ q, a, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      {...fadeUp(delay)}
      onClick={() => setOpen(!open)}
      className="glass-card"
      style={{
        padding: '20px 24px',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{q}</span>
        <ChevronDown size={18} color="var(--text-muted)" style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'rotate(0)', flexShrink: 0 }} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '12px', overflow: 'hidden' }}
          >
            {a}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

