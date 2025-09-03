'use client';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filterOptions?: { value: string; label: string }[];
  selectedFilter?: string;
  onFilterChange?: (filter: string) => void;
  placeholder?: string;
}

export default function SearchAndFilter({
  searchTerm,
  onSearchChange,
  filterOptions = [],
  selectedFilter = '',
  onFilterChange,
  placeholder = 'Search...'
}: SearchAndFilterProps) {
  return (
    <div className="row mb-4">
      <div className="col-md-8">
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder={placeholder}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      {filterOptions.length > 0 && (
        <div className="col-md-4">
          <select
            className="form-select"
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
    </div>
  );
}