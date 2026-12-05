import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import { getStudents, addStudent, updateStudent, deleteStudent } from './services/studentService';

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState('list');
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  async function handleLoadStudents() {
    setLoading(true);
    setNotice('');
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      setNotice(`${error.message} Make sure JSON Server is running on port 5000.`);
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() { setEditingStudent(null); setMode('form'); }
  function openEditForm(student) { setEditingStudent(student); setMode('form'); }

  async function handleFormSubmit(formData) {
    setSaving(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, { ...formData, id: editingStudent.id });
        window.alert('Student updated successfully. Click “Load Students” to refresh the list.');
      } else {
        await addStudent(formData);
        window.alert('Student added successfully. Click “Load Students” to view the updated list.');
      }
      setMode('list');
      setEditingStudent(null);
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) return;
    try {
      await deleteStudent(student.id);
      window.alert('Student deleted successfully. Click “Load Students” to refresh the list.');
      if (selectedStudent?.id === student.id) setMode('list');
    } catch (error) {
      setNotice(error.message);
    }
  }

  function handleView(student) { setSelectedStudent(student); setMode('details'); }
  function handleCancelForm() { setEditingStudent(null); setMode('list'); }

  return (
    <div className="app-shell">
      <header className="topbar"><div className="brand"><span className="brand-mark">SR</span><span>Student<span className="brand-light">Records</span></span></div><span className="topbar-label">RESULT MANAGEMENT SYSTEM</span></header>
      <main className="main-content">
        <div className="page-intro"><div><p className="eyebrow">ACADEMIC MANAGEMENT</p><h1>Student Results</h1><p className="intro-copy">Manage student records and academic performance in one place.</p></div><div className="session-badge"><span className="status-dot"></span> JSON Server connected locally</div></div>
        {notice && <div className="notice" role="alert"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
        {mode === 'list' && <StudentList students={students} onLoad={handleLoadStudents} onAdd={openAddForm} onEdit={openEditForm} onDelete={handleDelete} onView={handleView} loading={loading} />}
        {mode === 'form' && <StudentForm key={editingStudent?.id || 'new'} student={editingStudent} onSubmit={handleFormSubmit} onCancel={handleCancelForm} saving={saving} />}
        {mode === 'details' && <StudentDetails student={selectedStudent} onBack={() => setMode('list')} onEdit={openEditForm} />}
        <footer className="footer">Student Result Management System <span>•</span> Built with React, useState &amp; JSON Server</footer>
      </main>
    </div>
  );
}

export default App;
