import AdmissionForm from '../components/AdmissionForm';
import StudentList from '../components/StudentList';
import './HomePage.css';

function HomePage({ onEdit, editingStudent, onEditComplete }) {
  return (
    <div className="home-page">
      {editingStudent && editingStudent.id && (
        <div className="edit-form-container">
          <AdmissionForm
            editingStudent={editingStudent}
            onEditComplete={onEditComplete}
          />
        </div>
      )}
      <StudentList
        onEdit={onEdit}
        editingStudent={editingStudent}
      />
    </div>
  );
}

export default HomePage;
