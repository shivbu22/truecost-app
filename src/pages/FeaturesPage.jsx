import { motion } from 'framer-motion';
import { Shield, Eye, BarChart3, Clock, Lock, Globe, Cpu, FileSearch, Bell, Layers, Code, Smartphone, ArrowLeftRight, DownloadCloud, Puzzle, Scale, Calculator, AlertTriangle, Calendar, FileWarning, BadgePercent, LayoutList, History, Activity, TrendingDown, Landmark, Key, BookOpen, Target, CheckCircle2, XCircle, PenTool, ShieldAlert, Zap, Repeat, Percent, Home, Users, Sliders, Receipt, RefreshCw, ShieldCheck, FileText } from 'lucide-react';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });
const FEATURES = [
  { icon: Shield, title: 'Risk Scoring Engine', desc: 'Multi-factor AI model grades agreements from Low → Medium → High risk, considering interest rates, fees, penalties, and fine print clauses.', color: '#6C63FF' },
  { icon: Eye, title: 'Hidden Charges Radar', desc: 'Proprietary NLP pipeline detects processing fees, insurance charges, GST components, bounce charges, and prepayment penalties.', color: '#FF4D6D' },
  { icon: BarChart3, title: 'True Cost Breakdown', desc: 'Interactive charts splitting principal, interest, and total fee components with animated data visualizations.', color: '#00D4AA' },
  { icon: Clock, title: 'Instant Analysis', desc: 'Results in under 5 seconds. Paste any agreement and get comprehensive insights without signup or credit card.', color: '#FBBF24' },
  { icon: Lock, title: 'Zero-Storage Privacy', desc: 'All analysis runs in-memory. Your financial data is never stored, logged, or used for training. GDPR compliant.', color: '#A855F7' },
  { icon: Globe, title: 'India-First Design', desc: 'Built specifically for Indian financial products — BNPL, personal loans, credit cards, EMI schemes, and microfinance.', color: '#14B8A6' },
  { icon: Cpu, title: 'Advanced AI Models', desc: 'Powered by Claude 3.5 and GPT-4 for deep semantic understanding of complex legal and financial language.', color: '#EC4899' },
  { icon: FileSearch, title: 'Plain English Summary', desc: 'Translates dense legal jargon into clear, understandable language anyone can comprehend.', color: '#F59E0B' },
  { icon: Bell, title: 'Smart Alerts', desc: 'Configurable thresholds flag agreements that exceed safe debt-to-income ratios or contain predatory terms.', color: '#EF4444' },
  { icon: Layers, title: 'Batch Processing', desc: 'Pro users can upload and analyze up to 50 agreements simultaneously with parallel processing.', color: '#8B5CF6' },
  { icon: Code, title: 'REST API', desc: 'Full-featured API with SDKs for Python, JavaScript, and Go. Integrate analysis into your own applications.', color: '#06B6D4' },
  { icon: Smartphone, title: 'Mobile Optimized', desc: 'Fully responsive design works perfectly on any device — analyze agreements on the go.', color: '#10B981' },
  { icon: ArrowLeftRight, title: 'Document Comparison', desc: 'Upload two competing loan agreements to instantly see a side-by-side comparison of the true costs and hidden fees.', color: '#3B82F6' },
  { icon: DownloadCloud, title: 'Export & Share', desc: 'Download your complete analysis as a clean, professional PDF to share with co-signers, advisors, or for your own records.', color: '#10B981' },
  { icon: Puzzle, title: 'Browser Extension', desc: 'Auto-scan Terms & Conditions directly on lending websites. Get instant risk alerts before you even click "Agree".', color: '#F43F5E' },
  { icon: Scale, title: 'Negotiation Playbooks', desc: 'AI-generated counter-offer scripts and points of leverage based on the specific unfair clauses detected in your document.', color: '#EAB308' },
  { icon: Calculator, title: 'APR Recalculator', desc: 'Calculates the real Annual Percentage Rate (APR) by factoring in compounding frequency and hidden upfront charges.', color: '#0EA5E9' },
  { icon: AlertTriangle, title: 'Predatory Clause Detection', desc: 'Flags unilateral clauses that allow lenders to arbitrarily change interest rates without your explicit consent.', color: '#EF4444' },
  { icon: Calendar, title: 'Amortization Projection', desc: 'Generates a full month-by-month repayment schedule showing exact principal and interest splits over time.', color: '#10B981' },
  { icon: FileWarning, title: 'Late Fee Simulator', desc: 'Simulates compounding effects of late fees so you understand the exact cost and penalty traps of missing a payment.', color: '#F97316' },
  { icon: BadgePercent, title: 'Foreclosure Check', desc: 'Identifies lock-in periods and accurately calculates the precise financial penalties for paying off your loan early.', color: '#8B5CF6' },
  { icon: LayoutList, title: 'Clause Highlighting', desc: 'Colour-codes the original document to highlight exactly where the risky, safe, and unusual clauses are located.', color: '#EC4899' },
  { icon: History, title: 'Historical Rate Comparison', desc: 'Compares the offered interest rate against RBI historical benchmarks and current lending market averages.', color: '#06B6D4' },
  { icon: Activity, title: 'Sentiment Analysis', desc: 'Detects coercive, aggressive, or unusually defensive legal language that deviates from standard industry norms.', color: '#6C63FF' },
  { icon: TrendingDown, title: 'Debt Trap Warning', desc: 'Analyzes the repayment structure to warn against negative amortization, balloon payments, or revolving debt traps.', color: '#FF4D6D' },
  { icon: Landmark, title: 'Compliance Verification', desc: 'Cross-checks the agreement stipulations against current RBI regulations to ensure strict legal compliance.', color: '#14B8A6' },
  { icon: Key, title: 'Obligation Extraction', desc: 'Extracts an easy-to-read checklist of your exact legal obligations, reporting duties, and required actions.', color: '#FBBF24' },
  { icon: BookOpen, title: 'Multi-lingual Support', desc: 'Reads, analyzes, and translates financial documents from regional languages including Hindi, Marathi, and Tamil.', color: '#3B82F6' },
  { icon: Target, title: 'Credit Impact Estimator', desc: 'Estimates the potential impact on your CIBIL score based on the specific credit utilization and inquiry clauses.', color: '#A855F7' },
  { icon: PenTool, title: 'Dispute Resolution Flag', desc: 'Identifies mandatory arbitration clauses that waive your right to a fair trial or class-action lawsuit.', color: '#EF4444' },
  { icon: ShieldAlert, title: 'Cross-Default Checker', desc: 'Warns you if defaulting on this agreement automatically triggers defaults on your other unrelated loans.', color: '#F97316' },
  { icon: Zap, title: 'Variable Rate Stress Test', desc: 'Simulates your maximum possible EMI payments under the absolute worst-case scenario interest rate hikes.', color: '#0EA5E9' },
  { icon: Repeat, title: 'Subscription Trap Detector', desc: 'Auto-detects aggressive renewal clauses and explicit opt-out requirements buried in the terms of service.', color: '#8B5CF6' },
  { icon: Percent, title: 'Hidden Margin Extractor', desc: 'Calculates the real markup spread lenders charge over base repo rates, exposing uncompetitive pricing.', color: '#10B981' },
  { icon: Home, title: 'Escrow Requirement Analysis', desc: 'Flags forced escrow accounts and property insurance mandates often slipped into mortgage agreements.', color: '#06B6D4' },
  { icon: Users, title: 'Co-signer Risk Assessment', desc: 'Evaluates the exact legal liability risk for guarantors and family members co-signing the contract.', color: '#FBBF24' },
  { icon: Sliders, title: 'Custom Rule Builder', desc: 'Create private tracking rules to instantly flag specific clauses tailored to your corporate or personal acceptable risk metrics.', color: '#EC4899' },
  { icon: Receipt, title: 'Tax Implications Estimator', desc: 'Breaks down GST, TDS requirements, and stamp duty implications built directly into the contract execution.', color: '#6C63FF' },
  { icon: RefreshCw, title: 'Rollover Fee Analyzer', desc: 'Exposes compounding penalty fees specific to revolving credit lines and payday loan rollover clauses.', color: '#FF4D6D' },
  { icon: ShieldCheck, title: 'Document Watermarking', desc: 'Automatically applies invisible cryptographic watermarks to prove document integrity and origin.', color: '#A855F7' },
  { icon: FileText, title: 'Arbitration Warning', desc: 'Flags mandatory arbitration clauses restricting legal recourse heavily in the lenders favor over your rights.', color: '#14B8A6' },
];

const COMPARISON_DATA = [
  { label: 'Hidden Fee Detection', trad: 'Manual reading', trueCost: 'Automated (NLP)', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Processing Speed', trad: 'Days to Weeks', trueCost: '< 5 Seconds', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Risk Scoring Base', trad: 'Subjective analysis', trueCost: 'Multi-factor AI Predictor', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Cost Breakdown', trad: 'Dense spreadsheets', trueCost: 'Interactive visualisations', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Jargon Translation', trad: 'Consult Legal Expert', trueCost: 'Plain English Summaries', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Data Privacy', trad: 'Stored and shared internally', trueCost: 'Zero-Storage (In-memory)', tradIcon: XCircle, tcIcon: CheckCircle2 },
  { label: 'Platform Availability', trad: 'Limited consulting hours', trueCost: '24/7 Instant Access', tradIcon: XCircle, tcIcon: CheckCircle2 },
];

export default function FeaturesPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.span {...f()} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#6C63FF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Features</motion.span>
        <motion.h1 {...f(0.1)} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '12px' }}>
          Everything You Need to Decode Financial Agreements
        </motion.h1>
        <motion.p {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6 }}>
          From risk scoring to hidden charges detection — our AI-powered platform covers every angle.
        </motion.p>
      </section>
      
      <section style={{ padding: '0 32px 100px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div key={feat.title} {...f(i * 0.05)} whileHover={{ y: -6, background: 'var(--surface-2)' }}
                style={{ padding: '32px', background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', border: 'none', transition: 'background 0.3s' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: `${feat.color}12`, border: `none`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={22} color={feat.color} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{feat.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Comparison Matrix Section */}
      <section style={{ padding: '0 32px 100px', maxWidth: '1000px', margin: '0 auto' }}>
        <motion.div {...f()} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            TrueCost AI vs. Traditional Analysis
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)', marginTop: '12px' }}>
            Why leading advisors and individual borrowers are dropping manual spreadsheet checks.
          </p>
        </motion.div>

        <div style={{ background: 'var(--surface-1)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', padding: '16px', border: 'none' }}>
          {/* Header Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 2fr) 1.5fr 1.5fr', padding: '24px', background: 'var(--surface-2)', borderRadius: 'var(--radius-lg)', marginBottom: '8px', gap: '16px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Feature / Capability</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Traditional Methods</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: 'var(--primary)' }}>TrueCost AI</div>
          </div>
          
          {/* Data Rows */}
          {COMPARISON_DATA.map((row, i) => (
            <motion.div key={row.label} {...f(i * 0.05)} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 2fr) 1.5fr 1.5fr', padding: '24px', borderRadius: 'var(--radius-md)', transition: 'background 0.2s', gap: '16px', ...(i % 2 !== 0 && { background: 'var(--surface-2)' }) }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-3)'}
              onMouseLeave={(e) => e.currentTarget.style.background = i % 2 !== 0 ? 'var(--surface-2)' : 'transparent'}
            >
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                {row.label}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <row.tradIcon size={16} color="#EF4444" style={{ flexShrink: 0 }} /> {row.trad}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <row.tcIcon size={16} color="#10B981" style={{ flexShrink: 0 }} /> {row.trueCost}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
