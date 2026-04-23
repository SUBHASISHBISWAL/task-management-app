import { FaExclamationTriangle } from 'react-icons/fa';

const ConfirmModal = ({ onConfirm, onCancel, title, message }) => {
  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content shadow border-0">
            <div className="modal-body text-center p-4">
              <div className="text-danger mb-3">
                <FaExclamationTriangle size={48} />
              </div>
              <h5 className="fw-bold mb-3">{title}</h5>
              <p className="text-muted mb-4">{message}</p>
              <div className="d-flex justify-content-center gap-2">
                <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
                <button type="button" className="btn btn-danger px-4" onClick={onConfirm}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmModal;
