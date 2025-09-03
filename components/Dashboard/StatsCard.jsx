export default function StatsCard({ title, value, icon, bgColor, textColor, trend }) {
  return (
    <div className="col-xl-3 col-lg-6 col-md-6 mb-4">
      <div className={`card ${bgColor} ${textColor} h-100 shadow border-0 overflow-hidden position-relative`}>
        <div className="card-body d-flex align-items-center">
          <div className="flex-grow-1">
            <h6 className="card-title mb-1 opacity-75 text-uppercase small fw-bold">{title}</h6>
            <h2 className="card-text mb-0 fw-bold display-6">{value}</h2>
            {trend && (
              <small className={`opacity-75 ${trend.type === 'up' ? 'text-success' : 'text-danger'}`}>
                <i className={`bi ${trend.type === 'up' ? 'bi-arrow-up' : 'bi-arrow-down'} me-1`}></i>
                {trend.value}% from last month
              </small>
            )}
          </div>
          <div className="ms-3 opacity-50">
            <i className={`${icon} display-4`}></i>
          </div>
        </div>
        <div className="position-absolute top-0 end-0 p-3">
          <div className="rounded-circle bg-white bg-opacity-10 p-2">
            <i className={`${icon} fs-5`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}