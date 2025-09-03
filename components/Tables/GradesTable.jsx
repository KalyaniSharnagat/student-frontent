export default function GradesTable({ grades, onEditGrade, onDeleteGrade }) {
  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-success';
    if (grade.startsWith('B')) return 'text-info';
    if (grade.startsWith('C')) return 'text-warning';
    if (grade.startsWith('D')) return 'text-danger';
    return 'text-secondary';
  };

  const getGradeIcon = (grade) => {
    if (grade.startsWith('A')) return 'bi-star-fill';
    if (grade.startsWith('B')) return 'bi-star-half';
    if (grade.startsWith('C')) return 'bi-star';
    return 'bi-dash-circle';
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header bg-white border-bottom">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0 d-flex align-items-center">
            <i className="bi bi-graph-up me-2 text-primary"></i>
            Student Grades
          </h5>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-download me-1"></i>
              Export
            </button>
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-plus-lg me-1"></i>
              Add Grade
            </button>
          </div>
        </div>
      </div>
      
      <div className="card-body p-0">
        {grades.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-graph-up fs-1 text-muted mb-3"></i>
            <h5 className="text-muted">No grades available</h5>
            <p className="text-muted">Start by adding grades for students.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="ps-4">Course</th>
                  <th scope="col">Grade</th>
                  <th scope="col">Points</th>
                  <th scope="col">Semester</th>
                  <th scope="col">Year</th>
                  <th scope="col" className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade, index) => (
                  <tr key={grade.id} className={index % 2 === 0 ? 'bg-light bg-opacity-25' : ''}>
                    <td className="ps-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                          <i className="bi bi-book text-primary"></i>
                        </div>
                        <div>
                          <div className="fw-semibold">{grade.courseName}</div>
                          <small className="text-muted">Course Grade</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <i className={`bi ${getGradeIcon(grade.grade)} ${getGradeColor(grade.grade)} me-2`}></i>
                        <span className={`fw-bold fs-5 ${getGradeColor(grade.grade)}`}>
                          {grade.grade}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-secondary bg-opacity-10 text-dark px-3 py-2">
                        {grade.points.toFixed(1)}
                      </span>
                    </td>
                    <td>
                      <span className="fw-medium">{grade.semester}</span>
                    </td>
                    <td>
                      <span className="fw-medium">{grade.year}</span>
                    </td>
                    <td className="text-center">
                      <div className="btn-group btn-group-sm">
                        <button 
                          className="btn btn-outline-primary"
                          onClick={() => onEditGrade && onEditGrade(grade)}
                          title="Edit Grade"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-outline-danger"
                          onClick={() => onDeleteGrade && onDeleteGrade(grade.id)}
                          title="Delete Grade"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {grades.length > 0 && (
        <div className="card-footer bg-light border-top-0">
          <div className="d-flex justify-content-between align-items-center text-muted small">
            <span>Showing {grades.length} grades</span>
            <span>Average GPA: {(grades.reduce((sum, grade) => sum + grade.points, 0) / grades.length).toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}