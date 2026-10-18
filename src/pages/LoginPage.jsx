import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Activity } from 'lucide-react';
import { insforge } from '../lib/insforge';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError(null);
      const { error } = await insforge.auth.signInWithOAuth({
        provider: 'google',
        redirectTo: `${window.location.origin}/dashboard`
      });
      if (error) throw error;
    } catch (err) {
      console.error('Error logging in:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      background: 'var(--surface-base)'
    }}>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          padding: '48px',
          width: '100%',
          maxWidth: '440px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          background: 'var(--surface-1)',
          borderRadius: 'var(--radius-xl)'
        }}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
          background: 'var(--primary)'
        }} />

        <div style={{
          width: '64px', height: '64px', borderRadius: '16px',
          background: 'var(--surface-2)',
          border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px', color: '#A78BFA'
        }}>
          <Sparkles size={32} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700,
          marginBottom: '8px', color: 'var(--text-primary)'
        }}>
          Welcome Context
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)',
          marginBottom: '32px'
        }}>
          Sign in to orchestrate your financial analyses and save custom workflows.
        </p>

        {error && (
          <div style={{
            padding: '12px', borderRadius: 'var(--radius-sm)',
            background: 'rgba(239, 68, 68, 0.1)', border: 'none',
            color: '#FCA5A5', fontSize: '0.875rem', fontFamily: 'var(--font-body)',
            marginBottom: '24px'
          }}>
            {error}
          </div>
        )}

        <button 
          onClick={handleGoogleLogin} 
          disabled={loading}
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {loading ? (
            <Activity className="animate-spin" size={20} />
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          )}
          Continue with Google
        </button>

        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--text-muted)',
          marginTop: '32px'
        }}>
          By signing in, you agree to our <a href="/terms" style={{ color: 'var(--text-secondary)' }}>Terms</a> and <a href="/privacy" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</a>.
        </p>
      </motion.div>
    </div>
  );
}
