import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, FileText, BarChart3, Shield, AlertTriangle,
  Settings, HelpCircle, Sparkles, ChevronLeft, ChevronRight,
  Zap
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Dashboard' },
  { id: 'input', icon: FileText, label: 'Analyzer' },
  { id: 'costs', icon: BarChart3, label: 'Costs' },
  { id: 'risk', icon: Shield, label: 'Risk' },
  { id: 'hidden', icon: AlertTriangle, label: 'Charges' },
];

const BOTTOM_ITEMS = [
  { id: 'help', icon: HelpCircle, label: 'Help' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ collapsed, onToggle, activeSection }) {
  return (
    <motion.nav
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        width: collapsed ? '68px' : '220px',
        minHeight: '100vh',
        background: 'var(--surface-1)',
        borderRight: 'none',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 10px',
        transition: 'width var(--duration-normal) var(--ease-out-quint)',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 40,
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.2)',
      }}
    >
      {/* Logo Area */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 8px 28px',
        overflow: 'hidden',
      }}>
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: 'none',
          }}
        >
          <Sparkles size={18} color="white" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
            >
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #F0F2F7, #6C63FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                TrueCost
              </span>
              <div style={{
                fontSize: '0.6rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: '-2px',
              }}>
                AI Engine
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ━━━ Nav Items — Grid when expanded, List when collapsed ━━━ */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <AnimatePresence mode="wait">
          {!collapsed ? (
            /* ─── Icon Grid Mode (like the mockup) ─── */
            <motion.div
              key="grid"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="icon-grid"
            >
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    className={`icon-grid-item ${isActive ? 'active' : ''}`}
                    style={{ border: 'none', position: 'relative' }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-glow"
                        style={{
                          position: 'absolute',
                          inset: -1,
                          borderRadius: 'inherit',
                          background: 'var(--surface-2)',
                          pointerEvents: 'none',
                        }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                    <Icon size={20} style={{ color: isActive ? '#A78BFA' : 'var(--text-secondary)' }} />
                    <span style={{ color: isActive ? '#A78BFA' : 'var(--text-muted)' }}>
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            /* ─── Collapsed List Mode ─── */
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 3, scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '12px',
                      background: isActive
                        ? 'var(--surface-2)'
                        : 'transparent',
                      border: 'none',
                      borderRadius: 'var(--radius-md)',
                      color: isActive ? '#A78BFA' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      width: '100%',
                      position: 'relative',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        style={{
                          position: 'absolute',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          bottom: '-4px',
                          width: '20px',
                          height: '3px',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--primary)',
                          boxShadow: 'none',
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                    <Icon size={20} />
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pro Badge */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            padding: '14px',
            background: 'var(--surface-2)',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            marginBottom: '12px',
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
          }}>
            <Zap size={14} color="#A855F7" />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#A78BFA',
            }}>
              Upgrade to Pro
            </span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.6875rem',
            color: 'var(--text-muted)',
            lineHeight: 1.4,
          }}>
            Unlimited analyses & batch processing
          </p>
        </motion.div>
      )}

      {/* Bottom Items */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
        paddingTop: '12px',
        borderTop: 'none',
      }}>
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: collapsed ? 0 : 3, scale: 1.02 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: collapsed ? '10px' : '8px 14px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: 'transparent',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'color var(--duration-fast)',
                width: '100%',
                fontSize: '0.8125rem',
                fontFamily: 'var(--font-body)',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              <Icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </motion.button>
          );
        })}

        {/* Collapse Toggle */}
        <motion.button
          onClick={onToggle}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px',
            background: 'var(--surface-2)',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            marginTop: '8px',
            transition: 'all var(--duration-fast)',
          }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </motion.button>
      </div>
    </motion.nav>
  );
}
