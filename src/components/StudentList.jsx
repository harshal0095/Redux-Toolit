import { useState } from 'react';
import { useSelector } from 'react-redux';
import StudentListItem from './StudentListItem';
import SearchBar from './SearchBar';
import './StudentList.css';

function StudentList({ onEdit, editingStudent }) {
  const { list, loading } = useSelector(state => state.students);
  const [filteredList, setFilteredList] = useState([]);
  const [isFiltered, setIsFiltered] = useState(false);

  const handleFilter = (filtered) => {
    setFilteredList(filtered);
    setIsFiltered(true);
  };

  const displayList = isFiltered ? filteredList : list;

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Student Records</h2>
        <span className="student-count">
          {displayList.length} {displayList.length === 1 ? 'Student' : 'Students'}
          {isFiltered && <span className="badge-filtered">Filtered</span>}
        </span>
      </div>

      {list.length > 0 && (
        <SearchBar students={list} onFilter={handleFilter} />
      )}

      {loading && list.length === 0 && (
        <div className="loading-state">
          <div className="spinner-large"></div>
          <p>Loading students...</p>
        </div>
      )}

      {list.length === 0 && !loading && (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No students yet</h3>
          <p>Add your first student to get started with the admission management system.</p>
        </div>
      )}

      {list.length > 0 && displayList.length === 0 && isFiltered && (
        <div className="no-results-state">
          <div className="no-results-icon">🔍</div>
          <h3>No matching students</h3>
          <p>Try adjusting your search or filter criteria to find students.</p>
        </div>
      )}

      {displayList.length > 0 && (
        <div className="students-list">
          <div className="list-header-row">
            <div className="header-cell header-name">📝 Student Name</div>
            <div className="header-cell header-course">📚 Course</div>
            <div className="header-cell header-mobile">📱 Mobile</div>
            <div className="header-cell header-date">📅 Admission Date</div>
            <div className="header-cell header-actions">⚙️ Actions</div>
          </div>
          {displayList.map(student => (
            <StudentListItem
              key={student.id}
              student={student}
              onEdit={onEdit}
              isEditing={editingStudent?.id === student.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentList;
