import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';

// Contexts
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useMouseParallax } from './hooks/useMouseParallax';

// Pages
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import PricingPage from './pages/PricingPage';
import FeaturesPage from './pages/FeaturesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HowItWorksPage from './pages/HowItWorksPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import DocsPage from './pages/DocsPage';
import APIPage from './pages/APIPage';
import ChangelogPage from './pages/ChangelogPage';
import FAQPage from './pages/FAQPage';
import CareersPage from './pages/CareersPage';
import IntegrationsPage from './pages/IntegrationsPage';
import PressPage from './pages/PressPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Layout for all marketing/informational pages
function MarketingLayout({ children }) {
  const parallax = useMouseParallax(0.5);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--surface-base)' }}>
      {/* Structural Minimal Background */}
      <div className="mesh-gradient-bg" />
      <div className="noise-overlay" />
      
      <Navbar />
      <main style={{ flex: 1, position: 'relative', zIndex: 2 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

// Protected Route Wrapper
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Main App Router
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Auth Pages */}
          <Route path="/login" element={<MarketingLayout><LoginPage /></MarketingLayout>} />

          {/* Marketing pages (wrapped in Layout) */}
          <Route path="/" element={<MarketingLayout><HomePage /></MarketingLayout>} />
          <Route path="/pricing" element={<MarketingLayout><PricingPage /></MarketingLayout>} />
          <Route path="/features" element={<MarketingLayout><FeaturesPage /></MarketingLayout>} />
          <Route path="/about" element={<MarketingLayout><AboutPage /></MarketingLayout>} />
          <Route path="/contact" element={<MarketingLayout><ContactPage /></MarketingLayout>} />
          <Route path="/how-it-works" element={<MarketingLayout><HowItWorksPage /></MarketingLayout>} />
          <Route path="/blog" element={<MarketingLayout><BlogPage /></MarketingLayout>} />
          <Route path="/blog/:slug" element={<MarketingLayout><BlogPostPage /></MarketingLayout>} />
          <Route path="/docs" element={<MarketingLayout><DocsPage /></MarketingLayout>} />
          <Route path="/api" element={<MarketingLayout><APIPage /></MarketingLayout>} />
          <Route path="/api-reference" element={<Navigate to="/api" replace />} />
          <Route path="/changelog" element={<MarketingLayout><ChangelogPage /></MarketingLayout>} />
          <Route path="/faq" element={<MarketingLayout><FAQPage /></MarketingLayout>} />
          <Route path="/careers" element={<MarketingLayout><CareersPage /></MarketingLayout>} />
          <Route path="/integrations" element={<MarketingLayout><IntegrationsPage /></MarketingLayout>} />
          <Route path="/press" element={<MarketingLayout><PressPage /></MarketingLayout>} />
          <Route path="/privacy" element={<MarketingLayout><PrivacyPolicyPage /></MarketingLayout>} />
          <Route path="/terms" element={<MarketingLayout><TermsOfServicePage /></MarketingLayout>} />
          
          {/* Main Application Dashboard (Standalone Layout) */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
