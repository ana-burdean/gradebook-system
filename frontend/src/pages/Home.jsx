import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={styles.wrapper}>
      <div style={styles.hero}>
        <div style={styles.iconCircle}>
          <GraduationCap size={48} color="#6366f1" />
        </div>

        <h1 style={styles.title}>Gradebook</h1>

        <p style={styles.subtitle}>
          The modern standard for academic tracking and grade management.
        </p>

        <div style={styles.buttonGroup}>
          {user ? (
            <button
              onClick={() => navigate(`/${user.role.toLowerCase()}`)}
              style={styles.primaryBtn}
            >
              Go to Dashboard <ArrowRight size={20} />
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              style={styles.primaryBtn}
            >
              Get Started <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    backgroundColor: '#0f172a',
    minHeight: '100vh',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    width: '100%',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  hero: {
    maxWidth: '600px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  iconCircle: {
    backgroundColor: '#1e293b',
    padding: '20px',
    borderRadius: '24px',
    border: '1px solid #334155',
    marginBottom: '24px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
  },
  title: {
    fontSize: '72px',
    margin: 0,
    fontWeight: '800',
    letterSpacing: '-2px'
  },
  subtitle: {
    fontSize: '20px',
    color: '#94a3b8',
    marginTop: '32px',
    marginBottom: '48px',
    lineHeight: '1.6',
    maxWidth: '500px'
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center'
  },
  primaryBtn: {
    backgroundColor: '#6366f1',
    color: 'white',
    padding: '18px 36px',
    borderRadius: '14px',
    border: 'none',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.2s ease',
    boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
    ':hover': {
      backgroundColor: '#4f46e5',
      transform: 'translateY(-2px)'
    }
  }
};