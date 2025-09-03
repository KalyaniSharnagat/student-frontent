export default function AttendanceTable({ attendance, onEditAttendance, onDeleteAttendance }) {
  const getStatusBadge = (status) => {
    const badges = {
      present: { class: 'bg-success', icon: 'bi-check-circle-fill' },
      absent: { class: 'bg-danger', icon: 'bi-x-circle-fill' },
      late: { class: 'bg-warning', icon: 'bi-clock-fill' }
    };
    return badges[status] || { class: 'bg-secondary', icon: 'bi-question-circle' };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header bg-white border-bottom">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0 d-flex align-items-center">
            <i className="bi bi-calendar-check me-2 text-primary"></i>
            Attendance Records
          </h5>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-download me-1"></i>
              Export
            </button>
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-plus-lg me-1"></i>
              Mark Attendance
            </button>
          </div>
        </div>
      </div>
      
      <div className="card-body p-0">
        {attendance.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-calendar-x fs-1 text-muted mb-3"></i>
            <h5 className="text-muted">No attendance records</h5>
            <p className="text-muted">Start by marking attendance for students.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="ps-4">Student</th>
                  <th scope="col">Course</th>
                  <th scope="col">Date</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record, index) => {
                  const statusInfo = getStatusBadge(record.status);
                  return (
                    <tr key={record.id} className={index % 2 === 0 ? 'bg-light bg-opacity-25' : ''}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            <i className="bi bi-person-fill text-primary"></i>
                          </div>
                          <div>
                            <div className="fw-semibold">{record.studentName}</div>
                            <small className="text-muted">Student</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="fw-medium">{record.courseName}</div>
                        <small className="text-muted">Course</small>
                      </td>
                      <td>
                        <div className="fw-medium">{formatDate(record.date)}</div>
                      </td>
                      <td>
                        <span className={`badge ${statusInfo.class} d-flex align-items-center gap-1 w-fit px-3 py-2`}>
                          <i className={`bi ${statusInfo.icon}`}></i>
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="btn-group btn-group-sm">
                          <button 
                            className="btn btn-outline-primary"
                            onClick={() => onEditAttendance && onEditAttendance(record)}
                            title="Edit Attendance"
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button 
                            className="btn btn-outline-danger"
                            onClick={() => onDeleteAttendance && onDeleteAttendance(record.id)}
                            title="Delete Record"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {attendance.length > 0 && (
        <div className="card-footer bg-light border-top-0">
          <div className="d-flex justify-content-between align-items-center text-muted small">
            <span>Showing {attendance.length} attendance records</span>
            <div className="d-flex gap-3">
              <span className="text-success">
                <i className="bi bi-check-circle me-1"></i>
                Present: {attendance.filter(a => a.status === 'present').length}
              </span>
              <span className="text-warning">
                <i className="bi bi-clock me-1"></i>
                Late: {attendance.filter(a => a.status === 'late').length}
              </span>
              <span className="text-danger">
                <i className="bi bi-x-circle me-1"></i>
                Absent: {attendance.filter(a => a.status === 'absent').length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}