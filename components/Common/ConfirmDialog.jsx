'use client';

export default function ConfirmDialog({ 
  isOpen, 
  title, 
  message, 
  confirmText = 'Confirm', 
  cancelText = 'Cancel',
  onConfirm, 
  onCancel,
  type = 'danger' // danger, warning, success, primary
}) {
  if (!isOpen) return null;

  const getButtonClass = () => {
    const classes = {
      danger: 'btn-danger',
      warning: 'btn-warning',
      success: 'btn-success',
      primary: 'btn-primary'
    };
    return classes[type] || 'btn-danger';
  };

  const getIcon = () => {
    const icons = {
      danger: 'bi-exclamation-triangle-fill',
      warning: 'bi-exclamation-diamond-fill',
      success: 'bi-check-circle-fill',
      primary: 'bi-info-circle-fill'
    };
    return icons[type] || 'bi-exclamation-triangle-fill';
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title d-flex align-items-center">
              <i className={`bi ${getIcon()} me-2 text-${type}`}></i>
              {title}
            </h5>
          </div>
          
          <div className="modal-body">
            <p className="mb-0">{message}</p>
          </div>

          <div className="modal-footer border-0">
            <button 
              type="button" 
              className="btn btn-outline-secondary"
              onClick={onCancel}
            >
              {cancelText}
            </button>
            <button 
              type="button" 
              className={`btn ${getButtonClass()}`}
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}