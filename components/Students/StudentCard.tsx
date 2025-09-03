import { Student } from '@/types';

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

export default function StudentCard({ student, onEdit, onDelete }: StudentCardProps) {
  const getStatusBadge = (status: string) => {
    const badgeClass = {
      active: 'bg-success',
      inactive: 'bg-secondary',
      graduated: 'bg-info'
    }[status] || 'bg-secondary';
    
    return `badge ${badgeClass}`;
  };

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card shadow-sm border-0 h-100 student-card">
        <div className="card-body">
          <div className="d-flex align-items-center mb-3">
            <div className="avatar-circle bg-primary text-white d-flex align-items-center justify-content-center me-3">
              {student.firstName[0]}{student.lastName[0]}
            </div>
            <div className="flex-grow-1">
              <h6 className="card-title mb-1">{student.firstName} {student.lastName}</h6>
              <p className="text-muted small mb-0">{student.studentId}</p>
            </div>
            <span className={getStatusBadge(student.status)}>
              {student.status}
            </span>
          </div>
          
          <div className="student-details">
            <p className="card-text mb-2">
              <i className="bi bi-envelope me-2 text-muted"></i>
              {student.email}
            </p>
            <p className="card-text mb-2">
              <i className="bi bi-telephone me-2 text-muted"></i>
              {student.phone}
            </p>
            <p className="card-text mb-3">
              <i className="bi bi-award me-2 text-muted"></i>
              Grade: {student.grade}
            </p>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary btn-sm flex-fill"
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