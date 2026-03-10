import React from 'react';
import * as XLSX from 'xlsx';

const ReadStudents = ({ students, onCreate, onEdit, onDelete }) => {
  
  const handleDownload = () => {
    const formattedData = students.map(student => ({
      ...student,
      id: student.id.toString() 
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "StudentsData.xlsx");
  };

  return (
    <div>
      <div className="top-actions">
        <button className="btn-primary" onClick={onCreate}>+ Add New Student</button>
        <button className="btn-success" onClick={handleDownload}>Download Excel</button>
      </div>
      
      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr><td colSpan="4" style={{textAlign: 'center', padding: '30px'}}>No students found. Add a new student!</td></tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td style={{ fontWeight: '500' }}>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-edit" onClick={() => onEdit(student)}>Edit</button>
                      <button className="btn-delete" onClick={() => onDelete(student)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReadStudents;