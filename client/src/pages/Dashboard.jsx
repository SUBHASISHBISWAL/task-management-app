import { useState, useEffect } from 'react';
import { FaTasks, FaCheckCircle, FaSpinner, FaExclamationCircle } from 'react-icons/fa';
import { getTasks } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getTasks();
      const tasks = response.data;
      
      setStats({
        total: tasks.length,
        pending: tasks.filter(t => t.status === 'Pending').length,
        inProgress: tasks.filter(t => t.status === 'In Progress').length,
        completed: tasks.filter(t => t.status === 'Completed').length,
      });
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch stats', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="d-flex justify-content-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;
  }

  return (
    <div>
      <h2 className="mb-4 fw-bold">Dashboard Overview</h2>
      
      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-primary border-4 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted fw-bold text-uppercase mb-1">Total Tasks</h6>
                  <h3 className="mb-0 fw-bold">{stats.total}</h3>
                </div>
                <div className="text-primary opacity-50"><FaTasks size={32} /></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-warning border-4 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted fw-bold text-uppercase mb-1">Pending</h6>
                  <h3 className="mb-0 fw-bold">{stats.pending}</h3>
                </div>
                <div className="text-warning opacity-50"><FaExclamationCircle size={32} /></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-info border-4 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted fw-bold text-uppercase mb-1">In Progress</h6>
                  <h3 className="mb-0 fw-bold">{stats.inProgress}</h3>
                </div>
                <div className="text-info opacity-50"><FaSpinner size={32} /></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 border-start border-success border-4 h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted fw-bold text-uppercase mb-1">Completed</h6>
                  <h3 className="mb-0 fw-bold">{stats.completed}</h3>
                </div>
                <div className="text-success opacity-50"><FaCheckCircle size={32} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card shadow-sm border-0 mt-4">
        <div className="card-header bg-body border-bottom pt-3 pb-3">
          <h5 className="mb-0 fw-bold">Recent Activity</h5>
        </div>
        <div className="card-body p-0">
          <div className="p-5 text-center text-muted">
            <p>Welcome to the admin portal. Use the Tasks menu to manage your tasks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
