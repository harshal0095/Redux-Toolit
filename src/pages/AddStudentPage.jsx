import AdmissionForm from '../components/AdmissionForm';
import './AddStudentPage.css';

function AddStudentPage({ onEditComplete }) {
  return (
    <div className="add-student-page">
      <div className="page-header">
        <h2>New Student Admission</h2>
        <p className="page-description">Fill in the details below to add a new student to the system</p>
      </div>
      <div className="form-wrapper">
        <AdmissionForm onEditComplete={onEditComplete} />
      </div>
    </div>
  );
}

export default AddStudentPage;
