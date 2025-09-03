export default function RecentActivity() {
  const activities = [
    { 
      id: 1, 
      action: 'New student registered', 
      student: 'Emma Johnson', 
      time: '2 hours ago',
      icon: 'bi-person-plus',
      color: 'text-success'
    },
    { 
      id: 2, 
      action: 'Grade updated', 
      student: 'Michael Chen', 
      time: '4 hours ago',
      icon: 'bi-graph-up',
      color: 'text-info'
    },
    { 
      id: 3, 
      action: 'Attendance marked', 
      student: 'Sarah Williams', 
      time: '6 hours ago',
      icon: 'bi-calendar-check',
      color: 'text-warning'
    },
    { 
      id: 4, 
      action: 'Course enrollment', 
      student: 'David Rodriguez', 
      time: '1 day ago',
      icon: 'bi-book',
      color: 'text-primary'
    },
    { 
      id: 5, 
      action: 'Profile updated', 
      student: 'Ashley Thompson', 
      time: '2 days ago',
      icon: 'bi-person-gear',
      color: 'text-secondary'
    },
  ];

  return (
    <div className="card shadow border-0 h-100">
      <div className="card-header bg-white border-bottom">
        <h5 className="card-title mb-0 d-flex align-items-center">
          <i className="bi bi-clock-history me-2 text-primary"></i>
          Recent Activity
        </h5>
      </div>
      <div className="card-body p-0" style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <div className="list-group list-group-flush">
          {activities.map((activity, index) => (
            <div key={activity.id} className="list-group-item border-0 py-3 px-4">
              <div className="d-flex align-items-center">
                <div className={`rounded-circle p-2 me-3 ${activity.color} bg-light`}>
                  <i className={`${activity.icon} fs-6`}></i>
                </div>
                <div className="flex-grow-1">
                  <h6 className="mb-1 fw-semibold">{activity.action}</h6>
                  <p className="mb-0 text-muted small">{activity.student}</p>
                </div>
                <small className="text-muted">{activity.time}</small>
              </div>
              {index < activities.length - 1 && <hr className="my-2 opacity-25" />}
            </div>
          ))}
        </div>
      </div>
      <div className="card-footer bg-light border-top-0">
        <a href="#" className="btn btn-outline-primary btn-sm w-100">
          <i className="bi bi-arrow-right me-2"></i>
          View All Activities
        </a>
      </div>
    </div>
  );
}