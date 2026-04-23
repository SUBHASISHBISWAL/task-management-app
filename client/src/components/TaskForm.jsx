import { useState, useEffect } from 'react';

const TaskForm = ({ task, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    due_date: '',
    assigned_to: ''
  });

  useEffect(() => {
    if (task) {
      setFormData(task);
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content shadow">
            <div className="modal-header border-bottom-0 pb-0">
              <h5 className="modal-title fw-bold">{task ? 'Edit Task' : 'Create New Task'}</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-medium text-muted small text-uppercase">Task Title</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    required 
                    placeholder="E.g., Update User Documentation"
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-medium text-muted small text-uppercase">Description</label>
                  <textarea 
                    className="form-control" 
                    name="description" 
                    value={formData.description} 
                    onChange={handleChange} 
                    rows="3" 
                    required
                    placeholder="Detailed description of the task..."
                  ></textarea>
                </div>
                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-medium text-muted small text-uppercase">Status</label>
                    <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium text-muted small text-uppercase">Priority</label>
                    <select className="form-select" name="priority" value={formData.priority} onChange={handleChange}>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-medium text-muted small text-uppercase">Due Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      name="due_date" 
                      value={formData.due_date} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium text-muted small text-uppercase">Assigned To</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="assigned_to" 
                      value={formData.assigned_to} 
                      onChange={handleChange} 
                      required 
                      placeholder="E.g., John Doe"
                    />
                  </div>
                </div>
              </div>
              
              <div className="modal-footer border-top-0 pt-0">
                <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary fw-bold px-4">{task ? 'Update Task' : 'Save Task'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskForm;
