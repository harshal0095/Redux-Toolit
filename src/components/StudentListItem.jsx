import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteStudentAsync } from '../features/studentSlice';
import './StudentListItem.css';

function StudentListItem({ student, onEdit }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.students);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    dispatch(deleteStudentAsync(student.id));
    setShowConfirm(false);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCourseShort = (course) => {
    const parts = course.split(' - ');
    return parts[parts.length - 1];
  };

  return (
    <>
      <div className="list-item">
        <div className="item-row">
          <div className="item-cell item-name">
            <div className="name-badge">{student.name.charAt(0).toUpperCase()}</div>
            <div className="name-info">
              <p className="name">{student.name}</p>
              <p className="email">{student.email}</p>
            </div>
          </div>

          <div className="item-cell item-course">
            <span className="course-label">{getCourseShort(student.course)}</span>
          </div>

          <div className="item-cell item-mobile">
            <p className="mobile">{student.mobileNumber}</p>
          </div>

          <div className="item-cell item-date">
            <p className="date">{formatDate(student.admissionDate)}</p>
          </div>

          <div className="item-cell item-actions">
            <button
              className="action-btn edit-btn"
              onClick={() => onEdit(student)}
              disabled={loading}
              title="Edit student"
            >
              ✏️
            </button>
            <button
              className="action-btn delete-btn"
              onClick={handleDelete}
              disabled={loading}
              title="Delete student"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3 className="modal-title">Confirm Delete</h3>
            <p className="modal-message">
              Are you sure you want to delete <strong>{student.name}</strong>'s admission record? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-delete"
                onClick={confirmDelete}
                disabled={loading}
              >
                {loading ? '🔄 Deleting...' : '🗑️ Delete'}
              </button>
              <button
                className="btn btn-secondary"
                onClick={cancelDelete}
                disabled={loading}
              >
                ❌ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default StudentListItem;
