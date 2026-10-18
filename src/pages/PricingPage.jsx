import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, Zap, Crown, Building2, HelpCircle, ChevronDown } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const PLANS = [
  {
    name: 'Free', price: '₹0', period: '/forever', icon: Zap, color: '#00D4AA',
    desc: 'Perfect for individuals trying out the platform.',
    features: ['5 analyses/month', 'Basic risk scoring', 'Cost breakdown charts', 'Hidden charges detection', 'Plain English summary', 'Email support'],
    notIncluded: ['API access', 'Batch processing', 'PDF export', 'Priority support'],
    cta: 'Get Started Free', popular: false,
  },
  {
    name: 'Pro', price: '₹499', period: '/month', icon: Crown, color: '#6C63FF',
    desc: 'For professionals who analyze agreements regularly.',
    features: ['Unlimited analyses', 'Advanced AI model (GPT-4)', 'Batch processing (up to 50)', 'Full API access', 'PDF report export', 'Priority email support', 'Custom alert thresholds', 'Historical analysis archive'],
    notIncluded: [],
    cta: 'Start 14-Day Trial', popular: true,
  },
  {
    name: 'Enterprise', price: '₹1,499', period: '/month', icon: Building2, color: '#A855F7',
    desc: 'For teams and organizations at scale.',
    features: ['Everything in Pro', 'Unlimited batch processing', 'Team collaboration', 'Dedicated account manager', 'Custom model training', 'SLA guarantee (99.9%)', 'Audit compliance tools', 'SSO integration', 'On-premise deployment option', 'White-label API'],
    notIncluded: [],
    cta: 'Contact Sales', popular: false,
  },
];

const FAQS = [
  { q: 'Can I switch plans at any time?', a: 'Yes! You can upgrade, downgrade, or cancel at any time. Changes take effect at the start of the next billing cycle.' },
  { q: 'Is there a free trial for Pro?', a: 'Yes, Pro comes with a 14-day free trial. No credit card required to start.' },
  { q: 'What payment methods do you accept?', a: 'We accept UPI, credit/debit cards, net banking, and wallet payments via Razorpay.' },
  { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee on all paid plans.' },
  { q: 'What happens when I reach my free limit?', a: 'You\'ll be prompted to upgrade. Your existing analyses remain accessible.' },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Header */}
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.span {...fadeUp()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Simple, Transparent Pricing
        </motion.span>
        <motion.h1 {...fadeUp(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>
          Flexible Plans for Every Scale
        </motion.h1>
        <motion.p {...fadeUp(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6 }}>
          Start free. Upgrade when ready. No hidden charges — ironic, right?
        </motion.p>

        {/* Toggle */}
        <motion.div {...fadeUp(0.3)} style={{ marginTop: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: annual ? 'var(--text-muted)' : 'var(--text-primary)', fontWeight: 600 }}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            style={{
              width: '52px', height: '28px', borderRadius: '14px', cursor: 'pointer',
              background: annual ? 'var(--primary)' : 'var(--surface-3)',
              border: 'none', position: 'relative', transition: 'background 0.3s',
            }}
          >
            <div style={{
              width: '22px', height: '22px', borderRadius: '50%', background: 'white',
              position: 'absolute', top: '3px', left: annual ? '27px' : '3px', transition: 'left 0.3s',
            }} />
          </button>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: annual ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600 }}>
            Annual <span style={{ color: '#22C55E', fontSize: '0.75rem' }}>Save 20%</span>
          </span>
        </motion.div>
      </section>

      {/* Plans Grid */}
      <section style={{ padding: '0 32px 100px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
          {PLANS.map((plan, i) => {
            const Icon = plan.icon;
            const displayPrice = annual && plan.price !== '₹0'
              ? `₹${Math.round(parseInt(plan.price.replace(/[^\d]/g, '')) * 0.8).toLocaleString()}`
              : plan.price;
            return (
              <motion.div
                key={plan.name}
                {...fadeUp(i * 0.1)}
                whileHover={{ y: -8 }}
                style={{
                  padding: '36px', display: 'flex', flexDirection: 'column',
                  background: plan.popular ? 'var(--surface-2)' : 'var(--surface-1)',
                  borderRadius: 'var(--radius-xl)',
                  border: 'none',
                  position: 'relative',
                  boxShadow: 'none',
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute', top: '-12px', right: '24px',
                    padding: '4px 16px', borderRadius: 'var(--radius-full)',
                    background: 'var(--primary)',
                    fontFamily: 'var(--font-display)', fontSize: '0.6875rem', fontWeight: 700, color: 'white',
                  }}>
                    Most Popular
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                    background: `${plan.color}15`, border: `none`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} color={plan.color} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{plan.name}</h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{plan.desc}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>{displayPrice}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>{annual && plan.price !== '₹0' ? '/month (billed annually)' : plan.period}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={16} color={plan.color} /> {f}
                    </li>
                  ))}
                </ul>
                <Link to={plan.name === 'Enterprise' ? '/contact' : '/dashboard'} style={{ textDecoration: 'none' }}>
                  <button className={plan.popular ? 'btn-magnetic' : 'btn-secondary'} style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                    {plan.cta} <ArrowRight size={16} />
                  </button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 32px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.h2 {...fadeUp()} style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', textAlign: 'center', marginBottom: '40px' }}>
          Pricing FAQ
        </motion.h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {FAQS.map((faq, i) => <PricingFAQ key={i} q={faq.q} a={faq.a} delay={i * 0.08} />)}
        </div>
      </section>
    </div>
  );
}

function PricingFAQ({ q, a, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div {...fadeUp(delay)} onClick={() => setOpen(!open)} style={{
      padding: '20px 24px', background: 'var(--surface-1)', borderRadius: 'var(--radius-lg)',
      border: 'none', cursor: 'pointer',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{q}</span>
        <ChevronDown size={18} color="var(--text-muted)" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s', flexShrink: 0 }} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '12px', overflow: 'hidden' }}>
            {a}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
