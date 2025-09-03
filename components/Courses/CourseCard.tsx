import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
}

export default function CourseCard({ course, onEdit, onDelete }: CourseCardProps) {
  const progressPercentage = (course.enrolledStudents / course.maxCapacity) * 100;
  const isNearCapacity = progressPercentage > 80;

  return (
    <div className="col-lg-6 mb-4">
      <div className="card shadow-sm border-0 h-100 course-card">
        <div className="card-header bg-white border-bottom-0 pb-0">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h5 className="card-title mb-1">{course.name}</h5>
              <p className="text-muted small mb-0">{course.code}</p>
            </div>
            <span className={`badge ${course.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
              {course.status}
            </span>
          </div>
        </div>
        
        <div className="card-body">
          <p className="card-text mb-3">{course.description}</p>
          
          <div className="course-info mb-3">
            <div className="row g-3">
              <div className="col-6">
                <small className="text-muted">Instructor</small>
                <p className="mb-0 fw-medium">{course.instructor}</p>
              </div>
              <div className="col-6">
                <small className="text-muted">Credits</small>
                <p className="mb-0 fw-medium">{course.credits}</p>
              </div>
              <div className="col-12">
                <small className="text-muted">Schedule</small>
                <p className="mb-0 fw-medium">{course.schedule}</p>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <small className="text-muted">Enrollment</small>
              <small className={`fw-medium ${isNearCapacity ? 'text-warning' : 'text-muted'}`}>
                {course.enrolledStudents}/{course.maxCapacity}
              </small>
            </div>
            <div className="progress" style={{ height: '6px' }}>
              <div
                className={`progress-bar ${isNearCapacity ? 'bg-warning' : 'bg-primary'}`}
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary btn-sm flex-fill"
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