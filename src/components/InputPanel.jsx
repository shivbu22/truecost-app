import { useState, useEffect } from 'react';
import { FileText, Sparkles, Loader2, RotateCcw, Type, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRipple } from '../hooks/useRipple';
import { SAMPLE_INPUT } from '../utils/sampleData';
import MagneticButton from './MagneticButton';

const MAX_CHARS = 5000;

export default function InputPanel({ onAnalyze, isLoading }) {
  const [text, setText] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const ripple = useRipple();

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const handleLoadExample = (e) => {
    ripple(e);
    setText(SAMPLE_INPUT);
  };

  const handleAnalyze = () => {
    if (text.trim() && !isLoading) {
      onAnalyze(text.trim());
    }
  };

  const handleClear = (e) => {
    ripple(e);
    setText('');
  };

  const charPercentage = (charCount / MAX_CHARS) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        marginBottom: '20px',
      }}>
        <motion.div
          animate={isFocused ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
          transition={{ duration: 0.5 }}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FileText size={20} color="white" />
        </motion.div>
        <div style={{ flex: 1 }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.3rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            lineHeight: 1.2,
          }}>
            Agreement Analyzer
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            marginTop: '2px',
            marginBottom: '12px'
          }}>
            Paste any financial agreement below. Our AI scans for:
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {[
              "Hidden Margins", 
              "Arbitration Clauses", 
              "Cross-Default Risks",
              "Variable Rate Stress",
              "Subscription Traps",
              "Escrow Requirements",
              "Co-signer Risks",
              "Tax Implications",
              "Rollover Fees",
              "Prepayment Penalties",
              "Compound Interest Traps",
              "Data Privacy Waivers",
              "Auto-Renewal Clauses",
              "Late Fee Structures",
              "Guarantor Liabilities"
            ].map((feat, i) => (
              <motion.span
                key={feat}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  padding: '4px 10px',
                  borderRadius: '100px',
                  background: 'var(--surface-2)',
                  color: 'var(--primary)',
                  fontSize: '0.6875rem',
                  fontFamily: 'var(--font-mono)',
                  border: '1px solid rgba(139, 92, 246, 0.1)',
                  whiteSpace: 'nowrap'
                }}
              >
                {feat}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Neumorphic Textarea */}
      <div style={{ position: 'relative', marginBottom: '16px' }}>
        <textarea
          id="agreement-textarea"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste your loan agreement, BNPL terms, credit card terms & conditions here...

Example: Loan Amount, Interest Rate, Processing Fee, Tenure, Late Payment Fee, Prepayment Penalty, Insurance charges, GST details..."
          className="neuro-input"
          style={{ minHeight: '280px' }}
        />

        {/* Character Counter */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '10px',
          padding: '0 4px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Type size={13} color="var(--text-muted)" />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: charPercentage > 80 ? 'var(--warning)' : 'var(--text-muted)',
              transition: 'color 0.2s',
            }}>
              {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
            </span>
          </div>

          {/* Gradient progress mini-bar */}
          <div className="progress-bar-track" style={{ width: '90px', height: '3px' }}>
            <motion.div
              className="progress-bar-fill"
              style={{
                background: charPercentage > 80
                  ? 'linear-gradient(90deg, var(--warning), var(--danger))'
                  : undefined,
              }}
              animate={{ width: `${Math.min(charPercentage, 100)}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* ━━━ Action Buttons — Magnetic Primary ━━━ */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <MagneticButton
          onClick={handleAnalyze}
          disabled={!text.trim() || isLoading}
          style={{ flex: '1 1 auto', minWidth: '160px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} style={{ animation: 'spinSlow 1s linear infinite' }} />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Analyze Agreement
            </>
          )}
        </MagneticButton>

        <motion.button
          className="btn-secondary ripple-container"
          onClick={handleLoadExample}
          disabled={isLoading}
          style={{ minWidth: '140px' }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <Send size={15} />
          Load Example
        </motion.button>

        {text && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-ghost ripple-container"
            onClick={handleClear}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
          >
            <RotateCcw size={14} />
            Clear
          </motion.button>
        )}
      </div>

      {/* Keyboard hint */}
      <div style={{
        marginTop: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        opacity: 0.4,
      }}>
        <kbd style={{
          padding: '2px 8px',
          background: 'var(--surface-2)',
          borderRadius: '4px',
          fontSize: '0.6875rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
        }}>Ctrl</kbd>
        <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>+</span>
        <kbd style={{
          padding: '2px 8px',
          background: 'var(--surface-2)',
          borderRadius: '4px',
          fontSize: '0.6875rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
        }}>K</kbd>
        <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginLeft: '4px' }}>
          Command Palette
        </span>
      </div>
    </motion.div>
  );
}
