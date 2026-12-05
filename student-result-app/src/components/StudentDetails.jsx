import React from 'react';

function StudentDetails({ student, onBack, onEdit }) {
  if (!student) return null;
  return (
    <section className="panel details-panel">
      <button className="back-button" onClick={onBack}>← Back to students</button>
      <div className="details-profile"><span className="profile-avatar">{student.name?.charAt(0)?.toUpperCase() || 'S'}</span><p className="eyebrow">STUDENT RESULT</p><h2>{student.name}</h2><p className="muted">Student ID: {student.id}</p></div>
      <div className="result-grid">
        <div className="result-card"><span>Section</span><strong>{student.section}</strong></div>
        <div className="result-card"><span>Marks</span><strong>{student.marks}<small> / 100</small></strong></div>
        <div className="result-card"><span>Grade</span><strong>{student.grade}</strong></div>
      </div>
      <div className="details-actions"><button className="button button-secondary" onClick={onBack}>Back</button><button className="button button-primary" onClick={() => onEdit(student)}>Edit Student</button></div>
    </section>
  );
}

export default StudentDetails;
