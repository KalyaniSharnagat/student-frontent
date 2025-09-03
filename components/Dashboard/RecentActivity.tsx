export default function RecentActivity() {
  const activities = [
    { id: 1, action: 'New student registered', student: 'Emma Johnson', time: '2 hours ago' },
    { id: 2, action: 'Grade updated', student: 'Michael Chen', time: '4 hours ago' },
    { id: 3, action: 'Attendance marked', student: 'Sarah Williams', time: '6 hours ago' },
    { id: 4, action: 'Course enrollment', student: 'David Rodriguez', time: '1 day ago' },
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white border-bottom-0">
        <h5 className="card-title mb-0">
          <i className="bi bi-clock-history me-2 text-primary"></i>
          Recent Activity
        </h5>
      </div>
      <div className="card-body p-0">
        <div className="list-group list-group-flush">
          {activities.map((activity) => (
            <div key={activity.id} className="list-group-item border-0 py-3">
              <div className="d-flex w-100 justify-content-between align-items-center">
                <div>
                  <h6 className="mb-1">{activity.action}</h6>
                  <p className="mb-0 text-muted small">{activity.student}</p>
                </div>
                <small className="text-muted">{activity.time}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}