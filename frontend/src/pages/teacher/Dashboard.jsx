import React, { useEffect, useState } from 'react';
import api from '../../api';
import {
  BookOpen, PlusCircle, GraduationCap, Send, Users,
  Trash2, Edit2, Check, X, ChevronDown, ChevronUp, AlertCircle
} from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function TeacherDashboard() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [allGrades, setAllGrades] = useState([]);
  const [teacher, setTeacher] = useState(null);
  const [error, setError] = useState('');

  const [expandedSubjectId, setExpandedSubjectId] = useState(null);
  const [newSubject, setNewSubject] = useState('');
  const [gradeData, setGradeData] = useState({ studentId: '', subjectId: '', value: '' });
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setTeacher(user);
    if (user) {
      fetchSubjects(user.id);
      fetchStudents();
      fetchGrades();
    }
  }, []);

  const fetchSubjects = async (id) => {
    try {
      const res = await api.get(`/teacher/subjects/${id}`);
      setSubjects(res.data);
    } catch (err) { setError("Failed to fetch subjects."); }
  };

  const fetchStudents = async () => {
    try {
      const res = await api.get('/teacher/students');
      setStudents(res.data);
    } catch (err) { setError("Failed to fetch student list."); }
  };

  const fetchGrades = async () => {
    try {
      const res = await api.get('/student/report/all');
      setAllGrades(res.data || []);
    } catch (err) { setError("Failed to fetch grades."); }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/teacher/subjects', { name: newSubject, teacherId: teacher.id });
      setNewSubject('');
      fetchSubjects(teacher.id);
    } catch (err) { setError("Could not add subject."); }
  };

  const handlePostGrade = async (e) => {
    e.preventDefault();
    try {
      await api.post('/teacher/grades', {
        studentId: Number(gradeData.studentId),
        subjectId: Number(gradeData.subjectId),
        value: parseFloat(gradeData.value)
      });
      setGradeData({ ...gradeData, value: '' });
      fetchGrades();
      setError('');
    } catch (err) { setError("Failed to post grade. Check student selection."); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this grade permanently?")) {
      try {
        await api.delete(`/teacher/grades/${id}`);
        fetchGrades();
      } catch (err) { setError("Delete failed."); }
    }
  };

  const handleUpdate = async (grade) => {
    try {
      await api.put(`/teacher/grades`, { ...grade, value: parseFloat(editValue) });
      setEditingId(null);
      fetchGrades();
    } catch (err) { setError("Update failed."); }
  };

  const getStudentName = (id) => students.find(s => s.id == id)?.username || `Student ${id}`;

  if (!teacher) return null;

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', width: '100%' }}>
      <Navbar />
      <div style={styles.container}>

        {error && (
          <div style={styles.errorBanner}>
            <AlertCircle size={18} /> {error}
            <button onClick={() => setError('')} style={styles.closeBtn}>×</button>
          </div>
        )}

        <div style={styles.grid}>
          <div style={styles.column}>
            <section style={styles.section}>
              <div style={styles.flex}><PlusCircle color="#6366f1" /> <h3>Add New Subject</h3></div>
              <form onSubmit={handleAddSubject} style={styles.inlineForm}>
                <input style={styles.input} placeholder="Subject Name" value={newSubject} onChange={e => setNewSubject(e.target.value)} required />
                <button type="submit" style={styles.addBtn}><PlusCircle size={20} /></button>
              </form>
            </section>

            <section style={{...styles.section, marginTop: '20px'}}>
              <div style={styles.flex}><BookOpen color="#6366f1" /> <h2>My Subjects & Grades</h2></div>
              {subjects.map(sub => (
                <div key={sub.id} style={styles.subjectCard}>
                  <div style={styles.subjectHeader} onClick={() => setExpandedSubjectId(expandedSubjectId === sub.id ? null : sub.id)}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {expandedSubjectId === sub.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      <strong style={{fontSize: '15px'}}>{sub.name}</strong>
                    </div>
                    <span style={styles.idBadge}>ID: {sub.id}</span>
                  </div>
                  {expandedSubjectId === sub.id && (
                    <div style={styles.gradeList}>
                      {allGrades.filter(g => g.subjectId == sub.id).length > 0 ? (
                        allGrades.filter(g => g.subjectId == sub.id).map(g => (
                          <div key={g.id} style={styles.gradeItem}>
                            <span style={{fontSize: '14px'}}>{getStudentName(g.studentId)}</span>
                            {editingId === g.id ? (
                              <div style={{display: 'flex', gap: '8px'}}>
                                <input type="number" style={styles.miniInput} value={editValue} onChange={e => setEditValue(e.target.value)} />
                                <button onClick={() => handleUpdate(g)} style={styles.iconBtn}><Check size={16} color="#10b981"/></button>
                                <button onClick={() => setEditingId(null)} style={styles.iconBtn}><X size={16} color="#ef4444"/></button>
                              </div>
                            ) : (
                              <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                <b style={{color: '#6366f1'}}>{g.value}</b>
                                <button onClick={() => {setEditingId(g.id); setEditValue(g.value);}} style={styles.iconBtn}><Edit2 size={14} color="#94a3b8"/></button>
                                <button onClick={() => handleDelete(g.id)} style={styles.iconBtn}><Trash2 size={14} color="#ef4444"/></button>
                              </div>
                            )}
                          </div>
                        ))
                      ) : <p style={styles.emptyText}>No grades recorded.</p>}
                    </div>
                  )}
                </div>
              ))}
            </section>

            <section style={{...styles.section, marginTop: '20px'}}>
              <div style={styles.flex}><Users color="#6366f1" /> <h3>Student Directory</h3></div>
              {students.map(std => (
                <div key={std.id} style={styles.listItem}>
                  <span>{std.username}</span>
                  <span style={styles.idBadge}>ID: {std.id}</span>
                </div>
              ))}
            </section>
          </div>

          <div style={styles.column}>
            <section style={styles.section}>
              <div style={styles.flex}><GraduationCap color="#6366f1" /> <h2>Post Grade</h2></div>
              <form onSubmit={handlePostGrade} style={styles.gradeForm}>
                <label style={styles.label}>Student</label>
                <select style={styles.input} value={gradeData.studentId} onChange={e => setGradeData({...gradeData, studentId: e.target.value})} required>
                  <option value="">-- Choose Student --</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.username}</option>)}
                </select>
                <label style={styles.label}>Subject</label>
                <select style={styles.input} value={gradeData.subjectId} onChange={e => setGradeData({...gradeData, subjectId: e.target.value})} required>
                  <option value="">-- Choose Subject --</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <label style={styles.label}>Grade Value</label>
                <input style={styles.input} type="number" step="0.1" value={gradeData.value} onChange={e => setGradeData({...gradeData, value: e.target.value})} required />
                <button type="submit" style={styles.submitBtn}><Send size={18} /> Submit Grade</button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '40px', width: '100%', boxSizing: 'border-box' },
  grid: { display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' },
  column: { display: 'flex', flexDirection: 'column' },
  section: { backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155' },
  flex: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' },
  inlineForm: { display: 'flex', gap: '10px' },
  subjectCard: { backgroundColor: '#0f172a', borderRadius: '8px', marginBottom: '8px', border: '1px solid #334155', overflow: 'hidden' },
  subjectHeader: { display: 'flex', justifyContent: 'space-between', padding: '15px', cursor: 'pointer' },
  gradeList: { backgroundColor: '#1e293b', padding: '10px', borderTop: '1px solid #334155' },
  gradeItem: { display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #33415533' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', width: '100%', boxSizing: 'border-box', marginBottom: '10px' },
  miniInput: { width: '60px', backgroundColor: '#0f172a', color: 'white', border: '1px solid #6366f1', borderRadius: '4px', padding: '4px' },
  addBtn: { backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '0 15px', borderRadius: '8px', cursor: 'pointer' },
  submitBtn: { backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '10px' },
  listItem: { padding: '10px', backgroundColor: '#0f172a', borderRadius: '6px', marginBottom: '5px', display: 'flex', justifyContent: 'space-between', border: '1px solid #334155' },
  idBadge: { fontSize: '10px', color: '#94a3b8', backgroundColor: '#1e293b', padding: '2px 6px', borderRadius: '4px', border: '1px solid #334155' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  label: { fontSize: '12px', color: '#94a3b8', marginBottom: '6px', display: 'block' },
  emptyText: { textAlign: 'center', color: '#64748b', fontSize: '13px', padding: '10px' },
  errorBanner: { backgroundColor: '#7f1d1d', color: '#f87171', padding: '12px 20px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'space-between' },
  closeBtn: { background: 'none', border: 'none', color: 'white', fontSize: '18px', cursor: 'pointer' }
};