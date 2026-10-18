import { Link } from 'react-router-dom';
import { Sparkles, Mail, ArrowUpRight, Globe, MessageSquare } from 'lucide-react';

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', path: '/features' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'API', path: '/api' },
    { label: 'Integrations', path: '/integrations' },
  ],
  Resources: [
    { label: 'Documentation', path: '/docs' },
    { label: 'Blog', path: '/blog' },
    { label: 'Changelog', path: '/changelog' },
    { label: 'FAQ', path: '/faq' },
  ],
  Company: [
    { label: 'About', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact', path: '/contact' },
    { label: 'Press', path: '/press' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Cookie Policy', path: '/privacy' },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-main)',
      borderTop: 'none',
      padding: '0',
    }}>
      {/* CTA Banner */}
      <div style={{
        padding: '64px 32px',
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(108, 99, 255, 0.06) 0%, transparent 100%)',
      }}>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800,
          background: 'linear-gradient(135deg, var(--text-primary), #A78BFA)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: '12px',
        }}>
          Start Building Your Financial Future Today
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-secondary)',
          maxWidth: '500px', margin: '0 auto 28px',
        }}>
          Join thousands who've saved lakhs by understanding the true cost of their loans.
        </p>
        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <button className="btn-magnetic" style={{ padding: '14px 36px', fontSize: '1rem' }}>
            <Sparkles size={18} /> Try It Free — No Signup
          </button>
        </Link>
      </div>

      {/* Links Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '40px',
        padding: '48px 32px',
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: 'none',
      }}>
        {/* Brand Column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: 'var(--radius-md)',
              background: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={14} color="white" />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)',
            }}>
              TrueCost AI
            </span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.6,
            marginBottom: '20px',
          }}>
            Making financial agreements transparent for 1.4 billion Indians.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[Globe, MessageSquare, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: '36px', height: '36px', borderRadius: 'var(--radius-sm)',
                  background: 'var(--surface-2)', border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-muted)', transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--surface-3)';
                  e.currentTarget.style.color = '#A78BFA';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--surface-2)';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Link Columns */}
        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h4 style={{
              fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700,
              color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em',
              marginBottom: '16px',
            }}>
              {title}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.8125rem',
                      color: 'var(--text-secondary)', textDecoration: 'none',
                      transition: 'color 0.15s', display: 'flex', alignItems: 'center', gap: '4px',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div style={{
        padding: '20px 32px',
        borderTop: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--text-muted)',
        }}>
          © 2026 TrueCost AI. Built with ❤️ for financial transparency.
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)',
          padding: '4px 10px', background: 'var(--surface-1)', borderRadius: 'var(--radius-sm)',
          border: 'none',
        }}>
          v2.0.0-beta
        </span>
      </div>
    </footer>
  );
}
