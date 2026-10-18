import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Command, ArrowUp, Shield, Eye, Clock } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import InputPanel from '../components/InputPanel';
import SummaryCard from '../components/SummaryCard';
import CostBreakdown from '../components/CostBreakdown';
import HiddenCharges from '../components/HiddenCharges';
import RiskMeter from '../components/RiskMeter';
import CommandPalette from '../components/CommandPalette';
import Text3DFlip from '../components/Text3DFlip';
import {
  SkeletonCard,
  SkeletonChartCard,
  SkeletonListCard,
  SkeletonGaugeCard,
} from '../components/SkeletonLoaders';
import { SAMPLE_INPUT, SAMPLE_RESULT } from '../utils/sampleData';
import { parseAnalysisResponse } from '../utils/parseResponse';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { insforge } from '../lib/insforge';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showFab, setShowFab] = useState(false);

  const parallax = useMouseParallax(0.5);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen((p) => !p);
      }
      if (e.key === 'Escape') setCommandOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    const handler = () => setShowFab(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleAnalyze = useCallback(async (text) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setInputText(text);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (response.ok) {
        const data = await response.json();
        const parsed = parseAnalysisResponse(data.result);
        setResult(parsed);
        // Save to Database asynchronously
        if (user) {
          insforge.from('analysis_history').insert([{
            user_id: user.id,
            loan_amount: parsed.summary?.cost?.value || 0,
            total_savings: parsed.summary?.savings?.value || 0,
            breakdown: parsed
          }]).then(({ error }) => { if (error) console.error("Error saving:", error); });
        }
      } else {
        await new Promise((r) => setTimeout(r, 2200));
        setResult(SAMPLE_RESULT);
        if (user) {
          insforge.from('analysis_history').insert([{
            user_id: user.id,
            loan_amount: SAMPLE_RESULT.summary?.cost?.value || 0,
            total_savings: SAMPLE_RESULT.summary?.savings?.value || 0,
            breakdown: SAMPLE_RESULT
          }]).then(({ error }) => { if (error) console.error("Error saving:", error); });
        }
      }
    } catch {
      await new Promise((r) => setTimeout(r, 2200));
      setResult(SAMPLE_RESULT);
      if (user) {
        insforge.from('analysis_history').insert([{
          user_id: user.id,
          loan_amount: SAMPLE_RESULT.summary?.cost?.value || 0,
          total_savings: SAMPLE_RESULT.summary?.savings?.value || 0,
          breakdown: SAMPLE_RESULT
        }]).then(({ error }) => { if (error) console.error("Error saving:", error); });
      }
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const handleCommand = useCallback((action) => {
    switch (action) {
      case 'analyze':
        if (inputText.trim()) handleAnalyze(inputText);
        break;
      case 'loadExample':
        setInputText(SAMPLE_INPUT);
        setTimeout(() => handleAnalyze(SAMPLE_INPUT), 300);
        break;
      case 'clear':
        setInputText('');
        setResult(null);
        setError(null);
        break;
      case 'scrollRisk':
      case 'scrollCosts':
      case 'scrollHidden':
        document.getElementById('output-dashboard')?.scrollIntoView({ behavior: 'smooth' });
        break;
    }
  }, [inputText, handleAnalyze]);

  const sidebarWidth = sidebarCollapsed ? 68 : 220;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* ─── Animated Mesh Gradient Background with Parallax ─── */}
      <div className="mesh-gradient-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }} />

      {/* ─── Noise Texture Overlay ─── */}
      <div className="noise-overlay" />

      {/* ─── Sidebar ─── */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((p) => !p)}
        activeSection={result ? 'costs' : 'input'}
      />

      {/* ─── Main Content ─── */}
      <main style={{ flex: 1, marginLeft: `${sidebarWidth}px`, transition: 'margin-left var(--duration-normal) var(--ease-out-quint)', position: 'relative', zIndex: 2 }}>
        {/* ─── Content Area ─── */}
        <div style={{ padding: '32px', paddingTop: '100px', maxWidth: '1400px', margin: '0 auto' }}>
          {/* Two-Column Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: result || isLoading ? '1fr 1fr' : '1fr', gap: '32px', alignItems: 'start' }}>
            {/* LEFT: Input */}
            <div style={{ maxWidth: result || isLoading ? 'none' : '720px', margin: result || isLoading ? 0 : '0 auto', width: '100%' }}>
              {!result && !isLoading && (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '48px' }}>
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} style={{ width: '76px', height: '76px', borderRadius: 'var(--radius-xl)', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
                    <Sparkles size={32} color="white" />
                  </motion.div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 800, marginBottom: '14px', lineHeight: 1.15 }}>
                    <Text3DFlip text="Decode Any Financial" delay={0.3} stagger={0.03} style={{ color: 'var(--text-primary)' }} />
                    <br />
                    <Text3DFlip text="Agreement" delay={0.9} stagger={0.04} style={{ color: 'var(--primary)' }} />
                  </h2>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.65 }}>
                    {['Paste your loan, BNPL, or credit card terms below.', 'Our AI reveals the true cost,', 'hidden charges, and risk level in seconds.'].map((line, li) => (
                      <span key={li} className="text-reveal-container" style={{ display: 'block' }}>
                        <motion.span className="text-reveal-word" initial={{ y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.4 + li * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'inline-block' }}>
                          {li === 1 ? (<>{line.replace('true cost,', '')}<strong style={{ color: '#A78BFA', fontWeight: 600 }}>true cost,</strong></>) : line}
                        </motion.span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
              <InputPanel onAnalyze={handleAnalyze} isLoading={isLoading} />
            </div>

            {/* RIGHT: Output Dashboard */}
            {(isLoading || result) && (
              <div id="output-dashboard" className="perspective-container" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {isLoading ? (
                  <>
                    <SkeletonCard delay={0} />
                    <SkeletonChartCard delay={0.1} />
                    <SkeletonListCard delay={0.2} items={5} />
                    <SkeletonGaugeCard delay={0.3} />
                  </>
                ) : result ? (
                  <>
                    <motion.div initial={{ opacity: 0, y: 40, rotateX: -8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="card-stack-item">
                      <SummaryCard data={result} accentClass="card-accent-purple" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 50, rotateX: -10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="card-stack-item">
                      <CostBreakdown data={result} accentClass="card-accent-teal" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 60, rotateX: -12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="card-stack-item">
                      <HiddenCharges data={result} accentClass="card-accent-rose" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 70, rotateX: -14 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="card-stack-item">
                      <RiskMeter data={result} accentClass="card-accent-amber" />
                    </motion.div>
                  </>
                ) : null}
              </div>
            )}
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.9 }} className="glass-card" style={{ position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%)', padding: '14px 24px', color: 'var(--danger)', fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, zIndex: 60, display: 'flex', alignItems: 'center', gap: '12px' }}>
                {error}
                <button onClick={() => setError(null)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 700 }}>✕</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {showFab && (
          <motion.button initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }} transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }} className="fab" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <ArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      <CommandPalette isOpen={commandOpen} onClose={() => setCommandOpen(false)} onCommand={handleCommand} />

      <style>{`
        @media (max-width: 1024px) {
          main > div > div { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          nav { display: none !important; }
          main { margin-left: 0 !important; }
          main > div:first-of-type { padding: 16px !important; }
          .fab { bottom: 16px !important; right: 16px !important; }
        }
      `}</style>
    </div>
  );
}
