export default function StudentCard({ student, onEdit, onDelete, onViewDetails }) {
  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-success',
      inactive: 'bg-secondary',
      graduated: 'bg-info'
    };
    return `badge ${badges[status] || 'bg-secondary'}`;
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="col-xl-4 col-lg-6 col-md-6 mb-4">
      <div className="card shadow-sm border-0 h-100 student-card position-relative overflow-hidden">
        {/* Card Header with gradient */}
        <div className="card-header bg-gradient bg-primary text-white border-0 pb-0">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <div className="avatar-circle bg-white text-primary d-flex align-items-center justify-content-center me-3 fw-bold" 
                   style={{ width: '45px', height: '45px', borderRadius: '50%' }}>
                {getInitials(student.firstName, student.lastName)}
              </div>
              <div>
                <h6 className="card-title mb-0 fw-bold">{student.firstName} {student.lastName}</h6>
                <small className="opacity-75">{student.studentId}</small>
              </div>
            </div>
            <span className={`${getStatusBadge(student.status)} px-2 py-1 rounded-pill small`}>
              {student.status}
            </span>
          </div>
        </div>
        
        <div className="card-body">
          <div className="student-details">
            <div className="mb-2 d-flex align-items-center">
              <i className="bi bi-envelope me-2 text-muted"></i>
              <span className="small text-truncate">{student.email}</span>
            </div>
            <div className="mb-2 d-flex align-items-center">
              <i className="bi bi-telephone me-2 text-muted"></i>
              <span className="small">{student.phone}</span>
            </div>
            <div className="mb-3 d-flex align-items-center">
              <i className="bi bi-award me-2 text-muted"></i>
              <span className="small">Grade: <strong>{student.grade}</strong></span>
            </div>
            <div className="mb-3 d-flex align-items-center">
              <i className="bi bi-calendar-event me-2 text-muted"></i>
              <span className="small">Enrolled: {new Date(student.enrollmentDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="card-footer bg-light border-0">
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary btn-sm flex-fill"
              onClick={() => onViewDetails && onViewDetails(student)}
            >
              <i className="bi bi-eye me-1"></i>
              View
            </button>
            <button
              className="btn btn-outline-success btn-sm flex-fill"
              onClick={() => onEdit(student)}
            >
              <i className="bi bi-pencil me-1"></i>
              Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(student.id)}
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}