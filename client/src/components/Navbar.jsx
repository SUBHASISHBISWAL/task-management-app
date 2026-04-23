import { Link } from 'react-router-dom';
import { FaBars, FaMoon, FaSun, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = ({ theme, toggleTheme, toggleSidebar, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg border-bottom sticky-top" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
      <div className="container-fluid">
        <div className="d-flex align-items-center">
          <button className="btn btn-outline-secondary d-md-none me-2" onClick={toggleSidebar}>
            <FaBars />
          </button>
          <Link className="navbar-brand fw-bold text-primary" to="/">AdminPortal</Link>
        </div>
        
        <div className="d-flex align-items-center ms-auto">
          <button className="btn btn-link text-body me-3" onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
          </button>
          
          <div className="dropdown">
            <button className="btn btn-light dropdown-toggle d-flex align-items-center" type="button" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">
              <FaUserCircle size={24} className="me-2 text-secondary" />
              <span className="d-none d-sm-inline">Admin User</span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow" aria-labelledby="userMenu">
              <li><a className="dropdown-item" href="#">Profile</a></li>
              <li><a className="dropdown-item" href="#">Settings</a></li>
              <li><hr className="dropdown-divider" /></li>
              <li><button className="dropdown-item text-danger" onClick={onLogout}><FaSignOutAlt className="me-2" />Logout</button></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
