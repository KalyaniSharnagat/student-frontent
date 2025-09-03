interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  bgColor: string;
  textColor: string;
}

export default function StatsCard({ title, value, icon, bgColor, textColor }: StatsCardProps) {
  return (
    <div className="col-md-3 mb-4">
      <div className={`card ${bgColor} ${textColor} h-100 shadow-sm border-0`}>
        <div className="card-body d-flex align-items-center">
          <div className="flex-grow-1">
            <h6 className="card-title mb-1 opacity-75">{title}</h6>
            <h3 className="card-text mb-0 fw-bold">{value}</h3>
          </div>
          <div className="ms-3">
            <i className={`${icon} fs-1 opacity-75`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}