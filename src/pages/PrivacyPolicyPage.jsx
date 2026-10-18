import { motion } from 'framer-motion';
const f = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] } });

export default function PrivacyPolicyPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section style={{ textAlign: 'center', padding: '40px 32px 60px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.h1 {...f()} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--text-primary)' }}>Privacy Policy</motion.h1>
        <motion.p {...f(0.1)} style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-muted)', marginTop: '12px' }}>Last updated: January 1, 2026</motion.p>
      </section>
      <section style={{ padding: '0 32px 100px', maxWidth: '800px', margin: '0 auto' }}>
        <motion.div {...f(0.2)} style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p>At TrueCost AI, we take your privacy extremely seriously. Because we handle sensitive financial documents, we have built our entire system around a strict Zero-Data Retention model.</p>
          
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>1. Zero Storage Architecture</h2>
            <p>We do not store the financial agreements or text you paste into our dashboard. The text is processed in-memory during the lifetime of the request, analyzed by our AI models, and immediately discarded upon returning the results to your browser.</p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>2. Data We Do Collect</h2>
            <p>If you create a Pro or Enterprise account, we collect basic account information (name, email, API usage metrics). We use Stripe for payment processing and do not store your credit card information on our servers.</p>
            <p>For anonymous users, we collect standard anonymized web traffic data (via Google Analytics) to monitor platform health and performance.</p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>3. AI Model Training</h2>
            <p>We absolutely <strong>do not</strong> use user-submitted documents or agreements to train our AI models. Our proprietary models are trained entirely on publicly available financial documents, regulatory guidelines, and synthetic datasets.</p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>4. Third-Party Processors</h2>
            <p>We utilize Anthropic's Claude 3.5 API as part of our analysis pipeline. We have a Zero Data Retention agreement in place with Anthropic, ensuring they do not store or train on the data passing through the TrueCost API proxy.</p>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>Contact Us</h2>
            <p>For any privacy-related inquiries, data deletion requests, or questions regarding our architecture, please contact our Data Protection Officer at privacy@truecost.ai.</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
