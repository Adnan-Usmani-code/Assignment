import React, { useState, useEffect } from 'react';
import { Plus, Download, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import { exportToExcel } from './utils/excelExport';

const App = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Simulate initial loading only if there's potential data source (removed for clean start)
  useEffect(() => {
    if (students.length > 0) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddOrEdit = (data) => {
    setLoading(true);
    setTimeout(() => {
      if (editingStudent) {
        setStudents(students.map(s => s.id === editingStudent.id ? { ...data, id: s.id } : s));
      } else {
        setStudents([...students, { ...data, id: Date.now() }]);
      }
      setEditingStudent(null);
      setLoading(false);
    }, 800);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const openEditForm = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
      <header className="mb-10 animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Students Portal</h1>
            <p className="text-gray-500 font-medium">Manage student records with ease and precision.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => exportToExcel(filteredStudents, 'Students_List')}
              className="btn btn-secondary"
            >
              <Download size={18} />
              Export Excel
            </button>
            <button 
              onClick={() => { setEditingStudent(null); setIsFormOpen(true); }}
              className="btn btn-primary"
            >
              <Plus size={18} />
              Add Student
            </button>
          </div>
        </div>
      </header>

      <main className="glass-card overflow-hidden">
        <div className="p-6 border-b border-glass flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="input-field"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm font-medium text-gray-500">
            Showing <span className="text-indigo-600 font-bold">{filteredStudents.length}</span> students
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center gap-4"
              >
                <div className="w-12 h-12 border-4 border-white/10 border-t-indigo-500 rounded-full animate-spin"></div>
                <p className="text-gray-400 font-medium animate-pulse">Syncing data...</p>
              </motion.div>
            ) : (
              <motion.div 
                key="table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <StudentTable 
                  students={filteredStudents} 
                  onEdit={openEditForm} 
                  onDelete={handleDelete} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <StudentForm 
        isOpen={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setEditingStudent(null); }} 
        onSubmit={handleAddOrEdit}
        initialData={editingStudent}
      />

      <footer className="mt-8 text-center text-gray-400 text-sm font-medium">
        &copy; 2026 Student Management System • Built with React & Vite
      </footer>
    </div>
  );
};

export default App;
