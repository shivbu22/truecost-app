import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Menu, X, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  {
    label: 'Product',
    children: [
      { path: '/features', label: 'Features' },
      { path: '/how-it-works', label: 'How It Works' },
      { path: '/integrations', label: 'Integrations' },
      { path: '/api', label: 'API' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { path: '/blog', label: 'Blog' },
      { path: '/docs', label: 'Documentation' },
      { path: '/changelog', label: 'Changelog' },
      { path: '/faq', label: 'FAQ' },
    ],
  },
  { path: '/pricing', label: 'Pricing' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

function DropdownMenu({ items, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(22, 26, 34, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 'var(--radius-lg)',
            padding: '8px',
            minWidth: '200px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            zIndex: 100,
          }}
        >
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'block',
                padding: '10px 16px',
                borderRadius: 'var(--radius-sm)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(108, 99, 255, 0.08)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {item.label}
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '0 32px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(13, 15, 20, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: 'var(--radius-md)',
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={18} color="white" />
          </div>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800,
            background: 'linear-gradient(135deg, #F0F2F7, #A78BFA)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            TrueCost AI
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div
                key={link.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  padding: '8px 14px', background: 'none', border: 'none',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                  color: 'var(--text-secondary)', cursor: 'pointer',
                  borderRadius: 'var(--radius-sm)', transition: 'color 0.15s',
                }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  {link.label}
                  <ChevronDown size={14} style={{
                    transition: 'transform 0.2s',
                    transform: openDropdown === link.label ? 'rotate(180deg)' : 'rotate(0)',
                  }} />
                </button>
                <DropdownMenu items={link.children} isOpen={openDropdown === link.label} />
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  padding: '8px 14px',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                  color: location.pathname === link.path ? '#A78BFA' : 'var(--text-secondary)',
                  textDecoration: 'none', borderRadius: 'var(--radius-sm)',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = location.pathname === link.path ? '#A78BFA' : 'var(--text-secondary)';
                }}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Link
            to="/dashboard"
            className="btn-ghost desktop-nav"
            style={{ padding: '8px 16px', fontSize: '0.8125rem', textDecoration: 'none' }}
          >
            Login
          </Link>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <motion.button
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="btn-magnetic desktop-nav"
              style={{ padding: '8px 20px', fontSize: '0.8125rem' }}
            >
              <Zap size={14} />
              Try Free
            </motion.button>
          </Link>

          {/* mobile burger */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none', background: 'none', border: 'none',
              color: 'var(--text-primary)', cursor: 'pointer', padding: '8px',
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mobile-menu"
          >
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <div style={{
                    padding: '12px 16px',
                    fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700,
                    color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em',
                  }}>
                    {link.label}
                  </div>
                  {link.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      style={{
                        display: 'block', padding: '12px 24px',
                        fontFamily: 'var(--font-body)', fontSize: '0.9375rem',
                        color: 'var(--text-secondary)', textDecoration: 'none',
                      }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    display: 'block', padding: '14px 16px',
                    fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600,
                    color: location.pathname === link.path ? '#A78BFA' : 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
            <div style={{ padding: '16px' }}>
              <Link to="/dashboard" className="btn-magnetic" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}>
                <Zap size={14} /> Get Started Free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
        }
        .mobile-menu {
          position: fixed; top: 64px; right: 0; bottom: 0; width: 320px;
          background: rgba(13, 15, 20, 0.98); backdrop-filter: blur(20px);
          z-index: 49;
          overflow-y: auto; padding: 16px 0;
        }
      `}</style>
    </>
  );
}
