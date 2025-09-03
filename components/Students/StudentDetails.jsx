'use client';

export default function StudentDetails({ student, onClose, onEdit }) {
  if (!student) return null;

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-success',
      inactive: 'bg-secondary',
      graduated: 'bg-info'
    };
    return `badge ${badges[status] || 'bg-secondary'}`;
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header bg-primary text-white border-0">
            <h5 className="modal-title d-flex align-items-center">
              <i className="bi bi-person-circle me-2"></i>
              Student Details
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={onClose}
            ></button>
          </div>
          
          <div className="modal-body">
            {/* Student Header */}
            <div className="row mb-4">
              <div className="col-12">
                <div className="card bg-light border-0">
                  <div className="card-body d-flex align-items-center">
                    <div className="avatar-circle bg-primary text-white d-flex align-items-center justify-content-center me-4 fw-bold" 
                         style={{ width: '80px', height: '80px', borderRadius: '50%', fontSize: '24px' }}>
                      {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                    </div>
                    <div className="flex-grow-1">
                      <h3 className="mb-1">{student.firstName} {student.lastName}</h3>
                      <p className="text-muted mb-2">{student.studentId}</p>
                      <span className={`${getStatusBadge(student.status)} px-3 py-1 rounded-pill`}>
                        {student.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Student Information */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="card border-0 bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-primary">
                      <i className="bi bi-info-circle me-2"></i>
                      Personal Information
                    </h6>
                    <div className="mt-3">
                      <div className="mb-3">
                        <small className="text-muted">Full Name</small>
                        <div className="fw-medium">{student.firstName} {student.lastName}</div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Date of Birth</small>
                        <div className="fw-medium">
                          {new Date(student.dateOfBirth).toLocaleDateString()} 
                          <span className="text-muted ms-2">({calculateAge(student.dateOfBirth)} years old)</span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Grade</small>
                        <div className="fw-medium">{student.grade}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="card border-0 bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-primary">
                      <i className="bi bi-telephone me-2"></i>
                      Contact Information
                    </h6>
                    <div className="mt-3">
                      <div className="mb-3">
                        <small className="text-muted">Email Address</small>
                        <div className="fw-medium">
                          <a href={`mailto:${student.email}`} className="text-decoration-none">
                            {student.email}
                          </a>
                        </div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Phone Number</small>
                        <div className="fw-medium">
                          <a href={`tel:${student.phone}`} className="text-decoration-none">
                            {student.phone}
                          </a>
                        </div>
                      </div>
                      <div className="mb-3">
                        <small className="text-muted">Address</small>
                        <div className="fw-medium">{student.address}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="row">
              <div className="col-12">
                <div className="card border-0 bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-primary">
                      <i className="bi bi-mortarboard me-2"></i>
                      Academic Information
                    </h6>
                    <div className="row mt-3">
                      <div className="col-md-4">
                        <small className="text-muted">Student ID</small>
                        <div className="fw-medium">{student.studentId}</div>
                      </div>
                      <div className="col-md-4">
                        <small className="text-muted">Enrollment Date</small>
                        <div className="fw-medium">{new Date(student.enrollmentDate).toLocaleDateString()}</div>
                      </div>
                      <div className="col-md-4">
                        <small className="text-muted">Status</small>
                        <div>
                          <span className={`${getStatusBadge(student.status)} px-2 py-1 rounded-pill`}>
                            {student.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer border-0 bg-light">
            <button 
              type="button" 
              className="btn btn-outline-secondary" 
              onClick={onClose}
            >
              Close
            </button>
            <button 
              type="button" 
              className="btn btn-primary"
              onClick={() => onEdit(student)}
            >
              <i className="bi bi-pencil me-2"></i>
              Edit Student
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}