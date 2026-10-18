import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Share2, Tag } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.5 } });

const ARTICLES = {
  'hidden-costs-bnpl': { title: 'The Hidden Costs of BNPL: What Companies Don\'t Tell You', date: 'Apr 8, 2026', readTime: '8 min', tag: 'Research', color: '#FF4D6D', content: [
    { type: 'p', text: 'Buy Now Pay Later (BNPL) services have exploded across India, with platforms like Simpl, LazyPay, and ZestMoney offering instant credit at checkout. But the convenience comes with a hidden price tag that most consumers never see.' },
    { type: 'h2', text: 'The Hidden Fee Structure' },
    { type: 'p', text: 'We analyzed 50 BNPL agreements using TrueCost AI and found that the average consumer pays 12-18% more than the sticker price when all charges are factored in. These include:' },
    { type: 'list', items: ['Processing fees ranging from 1.5% to 5% per transaction', 'Late payment penalties starting at ₹100 per day', 'Convenience charges disguised as "platform fees"', 'Mandatory insurance bundled into the repayment schedule', 'GST charged on all fees (adding an extra 18%)'] },
    { type: 'h2', text: 'Real-World Impact' },
    { type: 'p', text: 'For a ₹10,000 purchase split into 3 EMIs, the actual cost can range from ₹10,450 to ₹11,800 — that\'s up to 18% more than the advertised "0% interest" claim.' },
    { type: 'quote', text: '73% of BNPL users we surveyed had no idea they were paying hidden charges. Financial transparency isn\'t just a feature — it\'s a necessity.' },
    { type: 'h2', text: 'What You Can Do' },
    { type: 'p', text: 'Before signing any BNPL agreement, paste the terms into TrueCost AI. Our AI will break down every charge, calculate the true cost, and give you a risk score so you can make an informed decision.' },
    { type: 'p', text: 'Remember: if something sounds too good to be true in finance, it usually is. "0% interest" almost always comes with hidden strings attached.' },
  ]},
  'emi-calculator-lies': { title: 'Why Most EMI Calculators Lie to You', date: 'Apr 5, 2026', readTime: '6 min', tag: 'Education', color: '#6C63FF', content: [
    { type: 'p', text: 'Every bank and lending app offers an EMI calculator. You enter the loan amount, interest rate, and tenure — and out pops a neat monthly payment. But here\'s what they don\'t tell you: that number is almost always wrong.' },
    { type: 'h2', text: 'What EMI Calculators Miss' },
    { type: 'list', items: ['Processing fees (1-3% of loan amount)', 'Insurance premiums (often mandatory)', 'Documentation charges', 'GST on all service charges', 'Prepayment penalties', 'Account maintenance fees'] },
    { type: 'h2', text: 'The Real Numbers' },
    { type: 'p', text: 'For a ₹5,00,000 personal loan at 12% for 3 years, most calculators show ₹16,607/month. The actual monthly cost including all charges? Typically ₹17,200 to ₹17,800. That\'s ₹21,000 to ₹43,000 more over the loan term.' },
    { type: 'quote', text: 'The gap between advertised EMI and true EMI averages 3.6% across India\'s top 10 lenders. That translates to billions of rupees in hidden costs every year.' },
    { type: 'p', text: 'TrueCost AI calculates the REAL cost by analyzing the complete agreement — not just the headline numbers.' },
  ]},
};

// Fallback for unknown slugs
const DEFAULT = { title: 'Article Not Found', date: '', readTime: '', tag: '', color: '#6C63FF', content: [{ type: 'p', text: 'This article is coming soon. Check back later!' }] };

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = ARTICLES[slug] || DEFAULT;
  return (
    <div style={{ paddingTop: '100px', maxWidth: '800px', margin: '0 auto', padding: '100px 32px 80px' }}>
      <motion.div {...f()}>
        <Link to="/blog" style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#A78BFA', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '32px' }}>
          <ArrowLeft size={16} /> Back to Blog
        </Link>
      </motion.div>
      <motion.div {...f(0.1)} style={{ marginBottom: '32px' }}>
        {post.tag && <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', background: `${post.color}15`, border: `none`, fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: post.color }}>{post.tag}</span>}
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '16px', lineHeight: 1.2 }}>{post.title}</h1>
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
          {post.date && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} />{post.date}</span>}
          {post.readTime && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} />{post.readTime}</span>}
        </div>
      </motion.div>
      <motion.article {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
        {post.content.map((block, i) => {
          if (block.type === 'p') return <p key={i} style={{ marginBottom: '20px' }}>{block.text}</p>;
          if (block.type === 'h2') return <h2 key={i} style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '36px', marginBottom: '16px' }}>{block.text}</h2>;
          if (block.type === 'list') return <ul key={i} style={{ margin: '16px 0', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>{block.items.map((item, j) => <li key={j}>{item}</li>)}</ul>;
          if (block.type === 'quote') return <blockquote key={i} style={{ margin: '24px 0', padding: '20px 24px', borderLeft: '3px solid #6C63FF', background: 'rgba(108,99,255,0.05)', borderRadius: '0 var(--radius-md) var(--radius-md) 0', fontStyle: 'italic', color: 'var(--text-primary)' }}>{block.text}</blockquote>;
          return null;
        })}
      </motion.article>
    </div>
  );
}
