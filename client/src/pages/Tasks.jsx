import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import TaskTable from '../components/TaskTable';
import TaskForm from '../components/TaskForm';
import ConfirmModal from '../components/ConfirmModal';
import ToastNotification from '../components/ToastNotification';
import Spinner from '../components/Spinner';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals state
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  // Current Task State
  const [currentTask, setCurrentTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  
  // Toast state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      showToast('Error fetching tasks', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleCreate = () => {
    setCurrentTask(null);
    setShowFormModal(true);
  };

  const handleEdit = (task) => {
    setCurrentTask(task);
    setShowFormModal(true);
  };

  const handleDeleteConfirm = (id) => {
    setTaskToDelete(id);
    setShowDeleteModal(true);
  };

  const handleSave = async (taskData) => {
    try {
      if (currentTask) {
        await updateTask(currentTask.id, taskData);
        showToast('Task updated successfully');
      } else {
        await createTask({ ...taskData, id: Date.now().toString() });
        showToast('Task created successfully');
      }
      setShowFormModal(false);
      fetchTasks();
    } catch (error) {
      showToast('Failed to save task', 'danger');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(taskToDelete);
      showToast('Task deleted successfully');
      setShowDeleteModal(false);
      fetchTasks();
    } catch (error) {
      showToast('Failed to delete task', 'danger');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0 fw-bold">Task Management</h2>
        <button className="btn btn-primary fw-bold shadow-sm" onClick={handleCreate}>
          + Create Task
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body">
          {loading ? (
            <Spinner />
          ) : (
            <TaskTable 
              tasks={tasks} 
              onEdit={handleEdit} 
              onDelete={handleDeleteConfirm} 
            />
          )}
        </div>
      </div>

      {showFormModal && (
        <TaskForm 
          task={currentTask} 
          onSave={handleSave} 
          onClose={() => setShowFormModal(false)} 
        />
      )}

      {showDeleteModal && (
        <ConfirmModal 
          onConfirm={handleDelete} 
          onCancel={() => setShowDeleteModal(false)} 
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
        />
      )}

      {toast.show && (
        <ToastNotification message={toast.message} type={toast.type} />
      )}
    </div>
  );
};

export default Tasks;
