import React from 'react';

const DeleteStudent = ({ student, onConfirm, onCancel }) => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2 style={{ color: '#ef4444' }}>Confirm Deletion</h2>
      <p style={{ fontSize: '16px', color: '#374151', margin: '20px 0' }}>
        Are you sure you want to delete the student <strong>{student.name}</strong>?
      </p>
      <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '30px' }}>
        This action cannot be undone.
      </p>
      <div>
        <button className="btn-delete" onClick={() => onConfirm(student.id)} style={{ marginRight: '12px' }}>
          Yes, Delete
        </button>
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
};

export default DeleteStudent;