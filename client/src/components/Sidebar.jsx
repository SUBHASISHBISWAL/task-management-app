import { NavLink } from 'react-router-dom';
import { FaHome, FaTasks, FaUsers, FaCog, FaTimes } from 'react-icons/fa';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div className={`sidebar bg-body-tertiary border-end ${isOpen ? 'show' : ''}`}>
      <div className="d-flex justify-content-between align-items-center p-3 d-md-none border-bottom">
        <span className="fw-bold fs-5">Menu</span>
        <button className="btn btn-sm btn-outline-secondary" onClick={toggleSidebar}>
          <FaTimes />
        </button>
      </div>
      <div className="p-3">
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item mb-2">
            <NavLink to="/" className={({isActive}) => `nav-link d-flex align-items-center ${isActive ? 'active' : 'text-body'}`} onClick={() => window.innerWidth < 768 && toggleSidebar()}>
              <FaHome className="me-3" /> Dashboard
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink to="/tasks" className={({isActive}) => `nav-link d-flex align-items-center ${isActive ? 'active' : 'text-body'}`} onClick={() => window.innerWidth < 768 && toggleSidebar()}>
              <FaTasks className="me-3" /> Tasks
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <a href="#" className="nav-link d-flex align-items-center text-body disabled">
              <FaUsers className="me-3" /> Users (Demo)
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#" className="nav-link d-flex align-items-center text-body disabled">
              <FaCog className="me-3" /> Settings (Demo)
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
