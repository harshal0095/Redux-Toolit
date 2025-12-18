import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchStudentsAsync } from './features/studentSlice';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AddStudentPage from './pages/AddStudentPage';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState('home');
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    dispatch(fetchStudentsAsync());
  }, [dispatch]);

  const handleEdit = (student) => {
    setEditingStudent(student);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditComplete = () => {
    setEditingStudent(null);
    setCurrentPage('home');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setEditingStudent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="main-content">
        {currentPage === 'home' && (
          <HomePage
            onEdit={handleEdit}
            editingStudent={editingStudent}
            onEditComplete={handleEditComplete}
          />
        )}
        {currentPage === 'add' && (
          <AddStudentPage onEditComplete={handleEditComplete} />
        )}
      </main>
      <footer className="footer">
        <p>&copy; 2025 Redux Toolkit based System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
