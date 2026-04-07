import React, { useEffect, useState } from 'react';
import api from '../../api';
import {
  Users, Trash2, Edit2, Check, X,
  ShieldCheck, UserPlus, Search, AlertCircle
} from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ username: '', role: '' });
  const [newUser, setNewUser] = useState({ username: '', password: '', role: 'STUDENT' });
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
      setError(''); // Clear errors on success
    } catch (err) {
      setError("Failed to load users. Ensure you are logged in as an Admin.");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', newUser);
      setNewUser({ username: '', password: '', role: 'STUDENT' });
      fetchUsers();
    } catch (err) {
      setError("Could not create user. Check if the username already exists.");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await api.put(`/admin/users/${id}`, editData);
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      setError("Update failed. Check your connection.");
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await api.delete(`/admin/users/${id}`);
        fetchUsers();
      } catch (err) {
        setError("Delete failed. You may not have permission.");
      }
    }
  };

  const filteredUsers = users.filter(u =>
    u.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', width: '100%' }}>
      <Navbar />

      <div style={styles.container}>
        {/* Error Banner */}
        {error && (
          <div style={styles.errorBox}>
            <AlertCircle size={18} />
            <span>{error}</span>
            <button onClick={() => setError('')} style={styles.closeBtn}>×</button>
          </div>
        )}

        <header style={styles.header}>
          <div style={styles.flex}>
            <div style={styles.iconBox}>
              <ShieldCheck size={24} color="#6366f1" />
            </div>
            <div>
              <h1 style={styles.title}>Admin Panel</h1>
              <p style={styles.subtitle}>System Access & User Management</p>
            </div>
          </div>
        </header>

        <div style={styles.dashboardGrid}>
          {/* CREATE USER FORM */}
          <aside style={styles.card}>
            <div style={styles.flex}>
              <UserPlus size={18} color="#6366f1"/>
              <h3 style={styles.cardTitle}>New User</h3>
            </div>
            <form onSubmit={handleCreate} style={styles.form}>
              <input
                style={styles.input}
                placeholder="Username"
                value={newUser.username}
                onChange={e => setNewUser({...newUser, username: e.target.value})}
                required
              />
              <input
                type="password"
                style={styles.input}
                placeholder="Password"
                value={newUser.password}
                onChange={e => setNewUser({...newUser, password: e.target.value})}
                required
              />
              <select
                style={styles.input}
                value={newUser.role}
                onChange={e => setNewUser({...newUser, role: e.target.value})}
              >
                <option value="STUDENT">STUDENT</option>
                <option value="TEACHER">TEACHER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
              <button type="submit" style={styles.createBtn}>Create Account</button>
            </form>
          </aside>

          {/* USER TABLE */}
          <main style={styles.card}>
            <div style={{...styles.flex, justifyContent: 'space-between', marginBottom: '20px'}}>
              <div style={styles.flex}><Users size={18} color="#6366f1"/> <h3 style={styles.cardTitle}>Users</h3></div>
              <div style={styles.searchBar}>
                <Search size={14} color="#94a3b8" />
                <input
                  style={styles.searchInput}
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>User</th>
                  <th style={styles.th}>Role</th>
                  <th style={{...styles.th, textAlign: 'center'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u.id}>
                    <td style={styles.td}>
                      {editingId === u.id ? (
                        <input style={styles.miniInput} value={editData.username} onChange={e => setEditData({...editData, username: e.target.value})} />
                      ) : (
                        <span style={styles.usernameText}>{u.username}</span>
                      )}
                    </td>
                    <td style={styles.td}>
                      {editingId === u.id ? (
                        <select style={styles.miniInput} value={editData.role} onChange={e => setEditData({...editData, role: e.target.value})}>
                          <option value="STUDENT">STUDENT</option>
                          <option value="TEACHER">TEACHER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      ) : (
                        <span style={styles.roleText}>{u.role}</span>
                      )}
                    </td>
                    <td style={{...styles.td, textAlign: 'center'}}>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                        {editingId === u.id ? (
                          <>
                            <button onClick={() => handleUpdate(u.id)} style={styles.iconBtn}><Check size={18} color="#6366f1"/></button>
                            <button onClick={() => setEditingId(null)} style={styles.iconBtn}><X size={18} color="#ef4444"/></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => { setEditingId(u.id); setEditData({username: u.username, role: u.role}); }} style={styles.iconBtn}><Edit2 size={16} color="#94a3b8"/></button>
                            <button onClick={() => handleDelete(u.id, u.username)} style={styles.iconBtn}><Trash2 size={16} color="#ef4444"/></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </main>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '40px 20px', maxWidth: '1100px', margin: '0 auto' },
  header: { marginBottom: '30px' },
  flex: { display: 'flex', alignItems: 'center', gap: '12px' },
  iconBox: { backgroundColor: '#1e293b', padding: '10px', borderRadius: '10px', border: '1px solid #334155' },
  title: { fontSize: '24px', fontWeight: 'bold', margin: 0 },
  subtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
  dashboardGrid: { display: 'grid', gridTemplateColumns: '300px 1fr', gap: '20px', alignItems: 'start' },
  card: { backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155' },
  cardTitle: { fontSize: '15px', fontWeight: 'bold', margin: 0 },
  form: { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '15px' },
  input: { padding: '10px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', fontSize: '14px' },
  createBtn: { backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
  searchBar: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#0f172a', padding: '6px 12px', borderRadius: '8px', border: '1px solid #334155' },
  searchInput: { background: 'none', border: 'none', color: 'white', fontSize: '13px', outline: 'none' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '12px 15px', color: '#94a3b8', fontSize: '13px', borderBottom: '1px solid #334155', fontWeight: '600' },
  td: { textAlign: 'left', padding: '18px 15px', borderBottom: '1px solid #334155' },
  usernameText: { fontSize: '15px', fontWeight: '600', color: '#f8fafc' },
  roleText: { fontSize: '13px', fontWeight: '700', color: 'white' },
  miniInput: { backgroundColor: '#0f172a', color: 'white', border: '1px solid #6366f1', padding: '6px', borderRadius: '6px', fontSize: '13px', width: '110px' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' },
  errorBox: { backgroundColor: '#7f1d1d', color: '#f87171', padding: '12px 20px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', position: 'relative' },
  closeBtn: { background: 'none', border: 'none', color: 'white', fontSize: '18px', cursor: 'pointer', position: 'absolute', right: '15px' }
};