export default function CourseCard({ course, onEdit, onDelete, onViewDetails }) {
  const progressPercentage = (course.enrolledStudents / course.maxCapacity) * 100;
  const isNearCapacity = progressPercentage > 80;
  const isFull = progressPercentage >= 100;

  const getProgressColor = () => {
    if (isFull) return 'bg-danger';
    if (isNearCapacity) return 'bg-warning';
    return 'bg-primary';
  };

  return (
    <div className="col-xl-6 col-lg-12 mb-4">
      <div className="card shadow-sm border-0 h-100 course-card position-relative overflow-hidden">
        {/* Status badge */}
        <div className="position-absolute top-0 end-0 m-3" style={{ zIndex: 1 }}>
          <span className={`badge ${course.status === 'active' ? 'bg-success' : 'bg-secondary'} px-3 py-2`}>
            {course.status}
          </span>
        </div>

        <div className="card-header bg-gradient bg-primary text-white border-0">
          <div className="row align-items-center">
            <div className="col-8">
              <h5 className="card-title mb-1 fw-bold">{course.name}</h5>
              <p className="mb-0 opacity-75">{course.code}</p>
            </div>
            <div className="col-4 text-end">
              <div className="course-icon bg-white bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center"
                   style={{ width: '50px', height: '50px' }}>
                <i className="bi bi-book-half fs-4"></i>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card-body">
          <p className="card-text mb-4 text-muted">{course.description}</p>
          
          <div className="course-info mb-4">
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-person-video3 me-2 text-primary"></i>
                  <div>
                    <small className="text-muted d-block">Instructor</small>
                    <span className="fw-medium">{course.instructor}</span>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-award me-2 text-primary"></i>
                  <div>
                    <small className="text-muted d-block">Credits</small>
                    <span className="fw-medium">{course.credits}</span>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-center">
                  <i className="bi bi-clock me-2 text-primary"></i>
                  <div>
                    <small className="text-muted d-block">Schedule</small>
                    <span className="fw-medium">{course.schedule}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enrollment Progress */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <small className="text-muted fw-medium">Enrollment Status</small>
              <small className={`fw-bold ${isFull ? 'text-danger' : isNearCapacity ? 'text-warning' : 'text-primary'}`}>
                {course.enrolledStudents}/{course.maxCapacity} Students
              </small>
            </div>
            <div className="progress" style={{ height: '8px' }}>
              <div
                className={`progress-bar ${getProgressColor()}`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                role="progressbar"
                aria-valuenow={progressPercentage}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
            {isFull && (
              <small className="text-danger mt-1 d-block">
                <i className="bi bi-exclamation-triangle me-1"></i>
                Course is at full capacity
              </small>
            )}
          </div>
        </div>

        <div className="card-footer bg-light border-0">
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary btn-sm flex-fill"
              onClick={() => onViewDetails && onViewDetails(course)}
            >
              <i className="bi bi-eye me-1"></i>
              Details
            </button>
            <button
              className="btn btn-outline-success btn-sm flex-fill"
              onClick={() => onEdit(course)}
            >
              <i className="bi bi-pencil me-1"></i>
              Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(course.id)}
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}