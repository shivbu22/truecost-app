import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, FileText, Sparkles, AlertTriangle, BarChart3,
  Shield, Command, ArrowRight, Zap
} from 'lucide-react';

const COMMANDS = [
  { id: 'analyze', label: 'Analyze Agreement', desc: 'Parse and analyze pasted text', icon: Sparkles, action: 'analyze' },
  { id: 'example', label: 'Load Example', desc: 'Load sample loan agreement', icon: FileText, action: 'loadExample' },
  { id: 'clear', label: 'Clear Input', desc: 'Clear the text area', icon: Zap, action: 'clear' },
  { id: 'risk', label: 'View Risk Factors', desc: 'Jump to risk assessment', icon: Shield, action: 'scrollRisk' },
  { id: 'costs', label: 'View Cost Breakdown', desc: 'Jump to cost chart', icon: BarChart3, action: 'scrollCosts' },
  { id: 'hidden', label: 'View Hidden Charges', desc: 'Jump to detected charges', icon: AlertTriangle, action: 'scrollHidden' },
];

export default function CommandPalette({ isOpen, onClose, onCommand }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filtered = COMMANDS.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (cmd) => {
    onCommand(cmd.action);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter' && filtered.length > 0) {
      handleSelect(filtered[0]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="command-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="command-palette"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                color="var(--text-tertiary)"
                style={{
                  position: 'absolute',
                  left: '18px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command..."
                style={{ paddingLeft: '48px' }}
              />
              <div style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}>
                <kbd style={{
                  padding: '2px 6px',
                  background: 'var(--surface-3)',
                  borderRadius: '4px',
                  fontSize: '0.625rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-tertiary)',
                  border: 'none',
                }}>ESC</kbd>
              </div>
            </div>

            {/* Results */}
            <div style={{
              maxHeight: '300px',
              overflowY: 'auto',
              padding: '8px',
            }}>
              {filtered.length === 0 ? (
                <div style={{
                  padding: '24px',
                  textAlign: 'center',
                  color: 'var(--text-tertiary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                }}>
                  No commands found
                </div>
              ) : (
                filtered.map((cmd, i) => {
                  const Icon = cmd.icon;
                  return (
                    <motion.button
                      key={cmd.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => handleSelect(cmd)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '12px 14px',
                        background: 'transparent',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        textAlign: 'left',
                        transition: 'background var(--duration-fast)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--surface-3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--neon-blue-glow)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <Icon size={16} color="var(--neon-blue)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                        }}>
                          {cmd.label}
                        </div>
                        <div style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.75rem',
                          color: 'var(--text-tertiary)',
                        }}>
                          {cmd.desc}
                        </div>
                      </div>
                      <ArrowRight size={14} color="var(--text-tertiary)" />
                    </motion.button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div style={{
              padding: '10px 18px',
              borderTop: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <Command size={12} color="var(--text-tertiary)" />
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.6875rem',
                color: 'var(--text-tertiary)',
              }}>
                TrueCost AI Command Palette
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
