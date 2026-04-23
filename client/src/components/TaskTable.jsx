import { useState } from 'react';
import { FaEdit, FaTrash, FaSearch, FaSort } from 'react-icons/fa';

const TaskTable = ({ tasks, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('due_date');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter tasks
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.assigned_to.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a[sortField] < b[sortField]) return sortOrder === 'asc' ? -1 : 1;
    if (a[sortField] > b[sortField]) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTasks = sortedTasks.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedTasks.length / itemsPerPage);

  const handleSort = (field) => {
    if (field === sortField) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return 'bg-success';
      case 'In Progress': return 'bg-info text-dark';
      case 'Pending': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High': return 'text-danger fw-bold';
      case 'Medium': return 'text-warning fw-bold';
      case 'Low': return 'text-success fw-bold';
      default: return '';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <div className="input-group w-50">
          <span className="input-group-text bg-light"><FaSearch /></span>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search tasks..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle border">
          <thead className="table-light">
            <tr>
              <th onClick={() => handleSort('title')} style={{cursor: 'pointer'}}>Title <FaSort className="ms-1 text-muted" size={12}/></th>
              <th>Description</th>
              <th onClick={() => handleSort('status')} style={{cursor: 'pointer'}}>Status <FaSort className="ms-1 text-muted" size={12}/></th>
              <th onClick={() => handleSort('priority')} style={{cursor: 'pointer'}}>Priority <FaSort className="ms-1 text-muted" size={12}/></th>
              <th onClick={() => handleSort('due_date')} style={{cursor: 'pointer'}}>Due Date <FaSort className="ms-1 text-muted" size={12}/></th>
              <th onClick={() => handleSort('assigned_to')} style={{cursor: 'pointer'}}>Assigned To <FaSort className="ms-1 text-muted" size={12}/></th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentTasks.length > 0 ? (
              currentTasks.map(task => (
                <tr key={task.id}>
                  <td className="fw-medium">{task.title}</td>
                  <td className="text-truncate" style={{maxWidth: '150px'}} title={task.description}>
                    {task.description}
                  </td>
                  <td><span className={`badge ${getStatusBadge(task.status)}`}>{task.status}</span></td>
                  <td className={getPriorityBadge(task.priority)}>{task.priority}</td>
                  <td>{new Date(task.due_date).toLocaleDateString()}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-2" style={{width: '28px', height: '28px', fontSize: '12px'}}>
                        {task.assigned_to.charAt(0).toUpperCase()}
                      </div>
                      {task.assigned_to}
                    </div>
                  </td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(task)} title="Edit">
                      <FaEdit />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)} title="Delete">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-muted">No tasks found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-muted small">Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredTasks.length)} of {filteredTasks.length} entries</span>
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>Previous</button>
            </li>
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>Next</button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default TaskTable;
