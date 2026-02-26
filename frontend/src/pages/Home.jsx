import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    color: 'white',
    padding: '80px 20px',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: '800',
    marginBottom: '16px',
    background: 'linear-gradient(90deg, #4a90e2, #7b68ee)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: '20px',
    color: '#aaa',
    maxWidth: '600px',
    margin: '0 auto 32px',
    lineHeight: '1.6',
  },
  ctaButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  features: {
    padding: '60px 20px',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  featuresTitle: {
    textAlign: 'center',
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '40px',
    color: '#1a1a2e',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '28px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    textAlign: 'center',
  },
  featureIcon: {
    fontSize: '40px',
    marginBottom: '16px',
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#1a1a2e',
  },
  featureDesc: {
    color: '#666',
    lineHeight: '1.6',
  },
};

const features = [
  {
    icon: '🤝',
    title: 'Exchange Services',
    description: 'Offer your skills and services to others in your community. Every hour of service earns you time credits.',
  },
  {
    icon: '⏰',
    title: 'Time Credits',
    description: 'Earn credits by providing services and spend them to receive help from others. Time is the currency.',
  },
  {
    icon: '🌐',
    title: 'Community Platform',
    description: 'Connect with people in your area who need your skills or can help you with theirs.',
  },
  {
    icon: '🔒',
    title: 'Secure & Trusted',
    description: 'JWT-based authentication ensures your account is secure. Verified user profiles build trust.',
  },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to Time Bank</h1>
        <p style={styles.heroSubtitle}>
          A peer-to-peer platform where time is the currency. Exchange services, earn credits,
          and build a stronger community together.
        </p>
        <div style={styles.ctaButtons}>
          {user ? (
            <Link to="/profile" className="btn btn-primary" style={{ fontSize: '17px', padding: '12px 28px' }}>
              View My Profile
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '17px', padding: '12px 28px' }}>
                Get Started Free
              </Link>
              <Link to="/login" className="btn btn-secondary" style={{ fontSize: '17px', padding: '12px 28px' }}>
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      <div style={styles.features}>
        <h2 style={styles.featuresTitle}>How It Works</h2>
        <div style={styles.featureGrid}>
          {features.map((feature, idx) => (
            <div key={idx} style={styles.featureCard}>
              <div style={styles.featureIcon}>{feature.icon}</div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
