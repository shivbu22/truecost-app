import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const FAQS = [
  { q: "Is TrueCost AI really free?", a: "Yes, our core analysis tool is completely free for individual consumers up to 5 agreements per month. We charge financial institutions and advisors who need API access or bulk processing." },
  { q: "Do you store my financial documents?", a: "No. TrueCost AI is built with a zero-storage architecture. Your documents are analyzed in memory and immediately discarded. We never use your personal financial data to train our AI models." },
  { q: "Can TrueCost AI read PDF documents?", a: "Yes! You can paste text directly, or upload PDF agreements. Our advanced OCR engine can even read scanned documents and images." },
  { q: "What types of agreements can it analyze?", a: "We support Personal Loans, Home Loans, Auto Loans, Buy Now Pay Later (BNPL) terms, Credit Card agreements, and Life/Health Insurance policies." },
  { q: "How accurate is the AI?", a: "Our models have been trained on over 500,000 Indian financial documents and tested by chartered accountants. We maintain a 99.4% accuracy rate in detecting documented hidden charges." },
  { q: "Can it analyze documents in Hindi?", a: "Yes, TrueCost AI currently supports English and Hindi, with support for Tamil, Telugu, and Marathi coming later in 2026." },
  { q: "What exactly is the Risk Score?", a: "The Risk Score (0-100) measures how favorable the agreement is to you. A score of 0-30 means low risk, while 61-100 indicates significant hidden costs, harsh penalties, or restrictive clauses." },
  { q: "How do I use the API?", a: "API access is available on our Pro and Enterprise plans. Once subscribed, you can generate API keys from your dashboard and integrate our analysis engine into your own applications." }
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: 'none' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', paddingRight: '20px' }}>{q}</h3>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} style={{ flexShrink: 0, color: 'var(--text-muted)' }}>
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} style={{ overflow: 'hidden' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, paddingBottom: '24px' }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#14B8A6', textTransform: 'uppercase', letterSpacing: '0.1em' }}>FAQ</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Frequently Asked Questions</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Everything you need to know about the product and billing.</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.div {...f(0.2)} style={{ background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', padding: '0 32px' }}>
          {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
        </motion.div>
      </section>
    </div>
  );
}
