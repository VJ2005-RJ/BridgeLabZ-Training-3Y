import React from 'react';

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView, loading }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STUDENT DIRECTORY</p>
          <h2>All students</h2>
          <p className="muted">Load the latest records from the JSON Server database.</p>
        </div>
        <div className="toolbar">
          <button className="button button-secondary" onClick={onLoad} disabled={loading}>
            {loading ? 'Loading…' : '↻ Load Students'}
          </button>
          <button className="button button-primary" onClick={onAdd}>＋ Add Student</button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h3>No students to display</h3>
          <p>Click “Load Students” to fetch records, or add a new student.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Section</th><th>Marks</th><th>Grade</th><th className="actions-heading">Actions</th></tr></thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td><div className="student-cell"><span className="avatar">{student.name?.charAt(0)?.toUpperCase() || 'S'}</span><div><strong>{student.name}</strong><small>ID: {student.id}</small></div></div></td>
                  <td><span className="section-pill">{student.section}</span></td>
                  <td><strong>{student.marks}</strong><span className="out-of"> / 100</span></td>
                  <td><span className={`grade grade-${String(student.grade).replace('+', 'plus').replace('-', 'minus')}`}>{student.grade}</span></td>
                  <td><div className="row-actions"><button className="text-button" onClick={() => onView(student)}>View</button><button className="text-button" onClick={() => onEdit(student)}>Edit</button><button className="text-button danger-text" onClick={() => onDelete(student)}>Delete</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="table-footer"><span>{students.length} student{students.length === 1 ? '' : 's'} currently displayed</span><span>Data is stored using JSON Server</span></div>
    </section>
  );
}

export default StudentList;
