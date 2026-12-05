import React, { useState } from 'react';

function StudentForm({ student, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState({
    name: student?.name || '',
    section: student?.section || 'A',
    marks: student?.marks ?? '',
    grade: student?.grade || 'A'
  });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const marks = Number(form.marks);
    if (!form.name.trim()) return setError('Please enter the student name.');
    if (form.marks === '' || !Number.isFinite(marks) || marks < 0 || marks > 100) {
      return setError('Marks must be a number between 0 and 100.');
    }
    setError('');
    onSubmit({ ...form, name: form.name.trim(), marks });
  }

  return (
    <section className="panel form-panel">
      <p className="eyebrow">STUDENT RECORD</p>
      <h2>{student ? 'Edit student' : 'Add a student'}</h2>
      <p className="muted">Enter the student’s result information below.</p>
      <form onSubmit={handleSubmit}>
        <label>Student name<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Vaibhav Jain" /></label>
        <div className="form-grid">
          <label>Section<select name="section" value={form.section} onChange={handleChange}><option value="A">Section A</option><option value="B">Section B</option><option value="C">Section C</option><option value="D">Section D</option></select></label>
          <label>Marks (out of 100)<input name="marks" type="number" min="0" max="100" value={form.marks} onChange={handleChange} placeholder="e.g. 85" /></label>
        </div>
        <label>Grade<select name="grade" value={form.grade} onChange={handleChange}><option>A+</option><option>A</option><option>B+</option><option>B</option><option>C</option><option>D</option><option>F</option></select></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions"><button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Saving…' : student ? 'Save Changes' : 'Add Student'}</button></div>
      </form>
    </section>
  );
}

export default StudentForm;
