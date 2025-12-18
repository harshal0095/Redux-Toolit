import './Navbar.css';

function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">📚</span>
          <h1>Admission Manager</h1>
        </div>
        <div className="navbar-nav">
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            🏠 Home
          </button>
          <button
            className={`nav-link ${currentPage === 'add' ? 'active' : ''}`}
            onClick={() => onNavigate('add')}
          >
            ➕ Add New Student
          </button>
        </div>
        <p className="navbar-tagline">Redux Toolkit based system</p>
      </div>
    </nav>
  );
}

export default Navbar;
