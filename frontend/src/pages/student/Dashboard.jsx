import React, { useEffect, useState } from 'react';
import api from '../../api';
import {
  GraduationCap, BookOpen, ChevronDown,
  ChevronUp, CheckCircle, XCircle, BarChart3, AlertCircle
} from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function StudentDashboard() {
  const [report, setReport] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

 useEffect(() => {
   const user = JSON.parse(localStorage.getItem('user'));
   if (user && user.id) {
     fetchData(user.id);
   }
 }, []);

  const fetchData = async (studentId) => {
    try {
      const reportRes = await api.get(`/student/report/${studentId}`);
      setReport(reportRes.data);

      const subRes = await api.get('/teacher/subjects/all');
      setSubjects(subRes.data);

      setError('');
    } catch (err) {
      console.error(err);
      setError("Failed to load academic data. Your session may have expired.");
    } finally {
      setLoading(false);
    }
  };

  const getSubjectName = (id) => subjects.find(s => s.id == id)?.name || `Subject ${id}`;

  if (loading) return <div style={styles.loader}>Loading Academic Data...</div>;

  const grouped = report?.grades?.reduce((acc, g) => {
    if (!acc[g.subjectId]) acc[g.subjectId] = [];
    acc[g.subjectId].push(g);
    return acc;
  }, {}) || {};

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', width: '100%' }}>
      <Navbar />

      <div style={styles.container}>
        {error && (
          <div style={styles.errorBox}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <header style={styles.header}>
          <div style={styles.flex}>
            <div style={styles.iconBox}>
              <GraduationCap size={24} color="#6366f1" />
            </div>
            <div>
              <h1 style={styles.title}>Academic Report</h1>
              <p style={styles.subtitle}>Current Overview</p>
            </div>
          </div>
        </header>

        {report ? (
          <div style={styles.dashboardGrid}>
            <aside style={styles.statsCard}>
              <div style={{...styles.flex, justifyContent: 'center', marginBottom: '10px'}}>
                <BarChart3 size={18} color="#94a3b8" />
                <span style={styles.statLabel}>General Average</span>
              </div>
              <h2 style={styles.avgText}>{report.average.toFixed(2)}</h2>

              <div style={{
                ...styles.statusBadge,
                backgroundColor: report.status === 'PASSED' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: report.status === 'PASSED' ? '#10b981' : '#ef4444',
                border: `1px solid ${report.status === 'PASSED' ? '#10b98133' : '#ef444433'}`
              }}>
                {report.status === 'PASSED' ? <CheckCircle size={16} /> : <XCircle size={16} />}
                <span>{report.status}</span>
              </div>
            </aside>

            <main style={styles.mainCard}>
              <div style={{...styles.flex, marginBottom: '20px'}}>
                <BookOpen size={18} color="#6366f1" />
                <h3 style={styles.cardTitle}>Subject Breakdown</h3>
              </div>

              {Object.keys(grouped).length > 0 ? Object.keys(grouped).map(sid => (
                <div key={sid} style={styles.accordion}>
                  <div
                    style={styles.accordionHeader}
                    onClick={() => setExpandedId(expandedId == sid ? null : sid)}
                  >
                    <div style={styles.flex}>
                      {expandedId == sid ? <ChevronUp size={16} color="#94a3b8" /> : <ChevronDown size={16} color="#94a3b8" />}
                      <span style={styles.subjectName}>{getSubjectName(sid)}</span>
                    </div>
                    <b style={styles.subjectAvg}>
                      {(grouped[sid].reduce((a, b) => a + b.value, 0) / grouped[sid].length).toFixed(2)}
                    </b>
                  </div>

                  {expandedId == sid && (
                    <div style={styles.gradePanel}>
                      {grouped[sid].map((g, i) => (
                        <div key={i} style={styles.gradeRow}>
                          <span>Grade {i + 1}</span>
                          <span style={styles.gradeValue}>{g.value.toFixed(1)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )) : <p style={styles.emptyText}>No grades recorded yet.</p>}
            </main>
          </div>
        ) : (
          !error && <div style={styles.emptyText}>No report data found.</div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '40px 20px', maxWidth: '1100px', margin: '0 auto' },
  header: { marginBottom: '32px' },
  flex: { display: 'flex', alignItems: 'center', gap: '12px' },
  iconBox: { backgroundColor: '#1e293b', padding: '10px', borderRadius: '10px', border: '1px solid #334155' },
  title: { fontSize: '24px', fontWeight: 'bold', margin: 0 },
  subtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
  dashboardGrid: { display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', alignItems: 'start' },
  statsCard: { backgroundColor: '#1e293b', padding: '40px 20px', borderRadius: '16px', border: '1px solid #334155', textAlign: 'center' },
  statLabel: { color: '#94a3b8', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' },
  avgText: { fontSize: '64px', fontWeight: '800', margin: '15px 0', color: 'white' },
  statusBadge: { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' },
  mainCard: { backgroundColor: '#1e293b', padding: '24px', borderRadius: '16px', border: '1px solid #334155' },
  cardTitle: { fontSize: '16px', fontWeight: 'bold', margin: 0 },
  accordion: { backgroundColor: '#0f172a', borderRadius: '10px', marginBottom: '12px', border: '1px solid #334155', overflow: 'hidden' },
  accordionHeader: { display: 'flex', justifyContent: 'space-between', padding: '16px 20px', cursor: 'pointer', transition: 'background 0.2s' },
  subjectName: { fontSize: '15px', fontWeight: '600', color: '#f1f5f9' },
  subjectAvg: { color: 'white', fontSize: '15px' },
  gradePanel: { padding: '10px 20px 20px 20px', background: 'rgba(30, 41, 59, 0.5)', borderTop: '1px solid #334155' },
  gradeRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #33415533', fontSize: '14px', color: '#94a3b8' },
  gradeValue: { color: 'white', fontWeight: '600' },
  loader: { height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' },
  emptyText: { textAlign: 'center', color: '#475569', marginTop: '20px' },
  errorBox: { backgroundColor: '#7f1d1d', color: '#f87171', padding: '12px 20px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }
};