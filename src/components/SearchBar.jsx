import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ students, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [isExpanded, setIsExpanded] = useState(false);

  const courses = ['B.Tech - Computer Science', 'B.Tech - Mechanical', 'B.Tech - Electronics', 'B.A - Economics', 'B.Sc - Physics', 'BBA - Management'];

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    applyFilters(term, selectedCourse, sortBy);
  };

  const handleCourseFilter = (e) => {
    const course = e.target.value;
    setSelectedCourse(course);
    applyFilters(searchTerm, course, sortBy);
  };

  const handleSort = (e) => {
    const sort = e.target.value;
    setSortBy(sort);
    applyFilters(searchTerm, selectedCourse, sort);
  };

  const applyFilters = (search, course, sort) => {
    let filtered = students.filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.mobileNumber.includes(search);
      
      const matchesCourse = course === '' || student.course === course;
      
      return matchesSearch && matchesCourse;
    });

    filtered.sort((a, b) => {
      switch(sort) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'date-newest':
          return new Date(b.admissionDate) - new Date(a.admissionDate);
        case 'date-oldest':
          return new Date(a.admissionDate) - new Date(b.admissionDate);
        case 'course':
          return a.course.localeCompare(b.course);
        default:
          return 0;
      }
    });

    onFilter(filtered);
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCourse('');
    setSortBy('name-asc');
    onFilter(students);
  };

  const activeFilters = (searchTerm ? 1 : 0) + (selectedCourse ? 1 : 0);

  return (
    <div className="search-container">
      <div className="search-header">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, email, or mobile..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => {
                setSearchTerm('');
                applyFilters('', selectedCourse, sortBy);
              }}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          className={`toggle-filters ${isExpanded ? 'active' : ''} ${activeFilters > 0 ? 'has-active' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
          title="Toggle filters"
        >
          <span>⚙️ Filters</span>
          {activeFilters > 0 && <span className="badge">{activeFilters}</span>}
        </button>
      </div>

      {isExpanded && (
        <div className="filters-panel">
          <div className="filter-group">
            <label htmlFor="course-filter">📚 Filter by Course</label>
            <select
              id="course-filter"
              value={selectedCourse}
              onChange={handleCourseFilter}
              className="filter-select"
            >
              <option value="">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-select">📊 Sort By</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={handleSort}
              className="filter-select"
            >
              <option value="name-asc">Name (A to Z)</option>
              <option value="name-desc">Name (Z to A)</option>
              <option value="date-newest">Latest Admission</option>
              <option value="date-oldest">Oldest Admission</option>
              <option value="course">Course</option>
            </select>
          </div>

          <button
            className="btn-reset"
            onClick={handleReset}
            disabled={!searchTerm && !selectedCourse && sortBy === 'name-asc'}
          >
            🔄 Reset Filters
          </button>
        </div>
      )}

      <div className="filter-tags">
        {searchTerm && (
          <span className="tag">
            🔍 "{searchTerm}"
            <button onClick={() => {
              setSearchTerm('');
              applyFilters('', selectedCourse, sortBy);
            }} className="tag-remove">×</button>
          </span>
        )}
        {selectedCourse && (
          <span className="tag">
            📚 {selectedCourse.split(' - ')[1]}
            <button onClick={() => {
              setSelectedCourse('');
              applyFilters(searchTerm, '', sortBy);
            }} className="tag-remove">×</button>
          </span>
        )}
        {sortBy !== 'name-asc' && (
          <span className="tag">
            📊 {sortBy === 'name-desc' ? 'Z to A' : sortBy === 'date-newest' ? 'Latest' : sortBy === 'date-oldest' ? 'Oldest' : 'Course'}
            <button onClick={() => {
              setSortBy('name-asc');
              applyFilters(searchTerm, selectedCourse, 'name-asc');
            }} className="tag-remove">×</button>
          </span>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
