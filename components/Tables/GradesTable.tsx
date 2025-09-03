import { Grade } from '@/types';

interface GradesTableProps {
  grades: Grade[];
}

export default function GradesTable({ grades }: GradesTableProps) {
  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-success';
    if (grade.startsWith('B')) return 'text-info';
    if (grade.startsWith('C')) return 'text-warning';
    if (grade.startsWith('D')) return 'text-danger';
    return 'text-secondary';
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white border-bottom-0">
        <h5 className="card-title mb-0">
          <i className="bi bi-graph-up me-2 text-primary"></i>
          Student Grades
        </h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">Course</th>
                <th scope="col">Grade</th>
                <th scope="col">Points</th>
                <th scope="col">Semester</th>
                <th scope="col">Year</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade) => (
                <tr key={grade.id}>
                  <td className="fw-medium">{grade.courseName}</td>
                  <td>
                    <span className={`fw-bold ${getGradeColor(grade.grade)}`}>
                      {grade.grade}
                    </span>
                  </td>
                  <td>{grade.points.toFixed(1)}</td>
                  <td>{grade.semester}</td>
                  <td>{grade.year}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-outline-danger btn-sm">
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}