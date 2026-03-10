import React, { useState } from 'react';

const CreateStudent = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.age) {
      setError('All fields are mandatory.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email format.');
      return;
    }
    onSave(formData);
  };

  return (
    <div>
      <h2>Add New Student</h2>
      {error && <p style={{ color: '#ef4444', fontWeight: '500' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Enter full name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="Enter email address" />
        </div>
        <div className="form-group">
          <label>Age</label>
          <input type="number" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} placeholder="Enter age" />
        </div>
        <div style={{ marginTop: '25px' }}>
        
          <button type="submit" className="btn-primary">Save Student</button>
          <button type="button" className="btn-cancel" onClick={onCancel} style={{ marginLeft: '12px' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreateStudent;