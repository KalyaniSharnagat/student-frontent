'use client';

export default function SearchAndFilter({
  searchTerm,
  onSearchChange,
  filterOptions = [],
  selectedFilter = '',
  onFilterChange,
  placeholder = 'Search...',
  showAddButton = false,
  addButtonText = 'Add New',
  onAddClick
}) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0 shadow-none"
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => onSearchChange('')}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>
          
          {filterOptions.length > 0 && (
            <div className="col-md-3">
              <select
                className="form-select form-select-lg"
                value={selectedFilter}
                onChange={(e) => onFilterChange?.(e.target.value)}
              >
                <option value="">All Categories</option>
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          {showAddButton && (
            <div className={`col-md-${filterOptions.length > 0 ? '3' : '6'} text-end`}>
              <button 
                className="btn btn-primary btn-lg"
                onClick={onAddClick}
              >
                <i className="bi bi-plus-lg me-2"></i>
                {addButtonText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}