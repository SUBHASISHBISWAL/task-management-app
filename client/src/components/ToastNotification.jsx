import { useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const ToastNotification = ({ message, type = 'success' }) => {
  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      <div className={`toast show align-items-center text-white bg-${type} border-0`} role="alert" aria-live="assertive" aria-atomic="true">
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center fw-medium">
            {type === 'success' ? <FaCheckCircle className="me-2" size={18} /> : <FaExclamationCircle className="me-2" size={18} />}
            {message}
          </div>
          <button type="button" className="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    </div>
  );
};

export default ToastNotification;
