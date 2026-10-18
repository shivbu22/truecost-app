import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Tag, User } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

const POSTS = [
  { slug: 'hidden-costs-bnpl', title: 'The Hidden Costs of BNPL: What Companies Don\'t Tell You', excerpt: 'Buy Now Pay Later sounds great — until you read the fine print. We analyzed 50 BNPL agreements and found shocking hidden charges.', date: 'Apr 8, 2026', readTime: '8 min', tag: 'Research', color: '#FF4D6D' },
  { slug: 'emi-calculator-lies', title: 'Why Most EMI Calculators Lie to You', excerpt: 'Online EMI calculators don\'t account for processing fees, insurance, and GST. Here\'s what your loan actually costs.', date: 'Apr 5, 2026', readTime: '6 min', tag: 'Education', color: '#6C63FF' },
  { slug: 'rbi-guidelines-2026', title: 'New RBI Guidelines 2026: What Borrowers Need to Know', excerpt: 'The Reserve Bank of India has introduced new transparency requirements for lenders. Here\'s how it affects you.', date: 'Apr 1, 2026', readTime: '10 min', tag: 'Regulatory', color: '#00D4AA' },
  { slug: 'credit-card-traps', title: '7 Credit Card Traps Banks Use (And How to Avoid Them)', excerpt: 'From minimum payment cycles to annual fee waivers that aren\'t, we expose the most common credit card tricks.', date: 'Mar 28, 2026', readTime: '7 min', tag: 'Tips', color: '#FBBF24' },
  { slug: 'personal-loan-comparison', title: 'Personal Loan Comparison: HDFC vs SBI vs ICICI in 2026', excerpt: 'We used TrueCost AI to analyze personal loan agreements from India\'s top 3 banks. The results will surprise you.', date: 'Mar 22, 2026', readTime: '12 min', tag: 'Comparison', color: '#A855F7' },
  { slug: 'ai-financial-literacy', title: 'How AI is Revolutionizing Financial Literacy in India', excerpt: 'From document analysis to risk scoring, AI is making financial products more transparent than ever before.', date: 'Mar 15, 2026', readTime: '9 min', tag: 'Technology', color: '#14B8A6' },
];

export default function BlogPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#6C63FF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Blog</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>Insights & Research</motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>Deep dives into financial transparency, hidden charges, and AI-powered analysis.</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
          {POSTS.map((post, i) => (
            <motion.div key={post.slug} {...f(i * 0.08)} whileHover={{ y: -6 }} style={{ background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {/* Gradient header band */}
              <div style={{ height: '6px', background: `linear-gradient(90deg, ${post.color}, ${post.color}88)` }} />
              <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <span style={{ padding: '3px 10px', borderRadius: 'var(--radius-full)', background: `${post.color}15`, border: `none`, fontFamily: 'var(--font-body)', fontSize: '0.6875rem', fontWeight: 600, color: post.color }}>{post.tag}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} />{post.readTime}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.3, flex: 0 }}>{post.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>{post.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: 'none' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{post.date}</span>
                  <Link to={`/blog/${post.slug}`} style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 600, color: '#A78BFA', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
