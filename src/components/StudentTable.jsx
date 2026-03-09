import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="table-container">
        <thead>
          <tr className="table-header">
            <th className="table-cell font-semibold text-xs tracking-wider">Name</th>
            <th className="table-cell font-semibold text-xs tracking-wider">Email</th>
            <th className="table-cell font-semibold text-xs tracking-wider">Age</th>
            <th className="table-cell font-semibold text-xs tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="table-row group">
              <td className="table-cell font-medium">{student.name}</td>
              <td className="table-cell text-gray-500">{student.email}</td>
              <td className="table-cell text-gray-500">{student.age}</td>
              <td className="table-cell text-right">
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <button 
                    onClick={() => onEdit(student)}
                    className="p-2 text-indigo-400 hover:text-indigo-300 hover:bg-white/5 rounded-xl transition-all"
                    title="Edit Student"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(student.id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
                    title="Delete Student"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4" className="py-20 text-center text-gray-500">
                <p className="text-lg font-medium mb-2">No students found</p>
                <p className="text-sm">Add your first student to get started!</p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
