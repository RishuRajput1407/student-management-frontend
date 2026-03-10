import React, { useState, useEffect } from 'react';
import ReadStudents from './components/ReadStudents';
import CreateStudent from './components/CreateStudent';
import UpdateStudent from './components/UpdateStudent';
import DeleteStudent from './components/DeleteStudent';
import './App.css';

const App = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState('read'); 
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fake loading & Initial Data
  useEffect(() => {
    setTimeout(() => {
      setStudents([
        { id: 1, name: 'John Doe', email: 'john@example.com', age: 20 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 22 }
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleAdd = (newStudent) => {
    setStudents([...students, { ...newStudent, id: Date.now() }]);
    setView('read');
  };

  const handleUpdate = (updatedStudent) => {
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    setView('read');
  };

  const handleDelete = (id) => {
    setStudents(students.filter(s => s.id !== id));
    setView('read');
  };

  return (
    <div className="app-container">
      <h1>Student Management System</h1>
      
      {isLoading ? (
        <p style={{ textAlign: 'center' }}>Loading data...</p>
      ) : (
        <>
          {view === 'read' && (
             <ReadStudents 
               students={students} 
               onCreate={() => setView('create')}
               onEdit={(student) => { setSelectedStudent(student); setView('update'); }}
               onDelete={(student) => { setSelectedStudent(student); setView('delete'); }}
             />
          )}
          {view === 'create' && <CreateStudent onSave={handleAdd} onCancel={() => setView('read')} />}
          {view === 'update' && <UpdateStudent student={selectedStudent} onSave={handleUpdate} onCancel={() => setView('read')} />}
          {view === 'delete' && <DeleteStudent student={selectedStudent} onConfirm={handleDelete} onCancel={() => setView('read')} />}
        </>
      )}
    </div>
  );
};

export default App;