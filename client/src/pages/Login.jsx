import { useState } from 'react';
import { FaLock, FaUser } from 'react-icons/fa';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@admin.com' && password === 'admin') {
      onLogin();
    } else {
      setError('Invalid credentials. Use admin@admin.com / admin');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-body-tertiary">
      <div className="card shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">AdminPortal</h2>
            <p className="text-muted">Sign in to your account</p>
          </div>
          
          {error && <div className="alert alert-danger py-2">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3 input-group">
              <span className="input-group-text bg-light text-secondary"><FaUser /></span>
              <input 
                type="email" 
                className="form-control bg-light" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            
            <div className="mb-4 input-group">
              <span className="input-group-text bg-light text-secondary"><FaLock /></span>
              <input 
                type="password" 
                className="form-control bg-light" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            
            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Sign In</button>
            
            <div className="text-center mt-3 text-muted small">
              Demo: admin@admin.com / admin
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
