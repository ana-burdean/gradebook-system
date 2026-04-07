import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, User as UserIcon, Home } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logoLink}>
          <GraduationCap size={32} color="#6366f1" />
          <span style={styles.brandText}>Gradebook <span style={{ color: '#6366f1' }}></span></span>
        </Link>

        <div style={styles.actions}>
          {user ? (
            <>
              <div style={styles.userInfo}>
                <UserIcon size={18} color="#94a3b8" />
                <span style={styles.username}>
                  {user.username} <span style={styles.roleTag}>({user.role})</span>
                </span>
              </div>

              <button onClick={handleLogout} style={styles.logoutBtn}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} style={styles.loginBtn}>Sign In</button>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#1e293b',
    borderBottom: '1px solid #334155',
    padding: '0 40px', // Increased side padding
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    width: '100%',
    boxSizing: 'border-box' // Essential for full width
  },
  container: {
    width: '100%', // Removed maxWidth
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoLink: { display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white' },
  brandText: { fontSize: '22px', fontWeight: 'bold' },
  actions: { display: 'flex', alignItems: 'center', gap: '20px' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#0f172a', padding: '6px 12px', borderRadius: '20px', border: '1px solid #334155' },
  username: { fontSize: '14px', color: '#cbd5e1' },
  roleTag: { fontSize: '11px', color: '#6366f1', fontWeight: 'bold', marginLeft: '4px' },
  navBtn: { background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' },
  logoutBtn: { backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' },
  loginBtn: { backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }
};