import React from 'react';
import SearchBar from '../../../../components/SearchBar/SearchBar';
import { Filter, SlidersHorizontal } from 'lucide-react';
import './CompanySearch.css';

const TYPES = ['All', 'Product', 'Service'];
const STATUSES = ['All', 'Active', 'Upcoming', 'Closed'];

const CompanySearch = ({ filters, onFilterChange, resultCount, totalCount }) => {
  return (
    <div className="company-search-bar">
      <div className="company-search-top">
        <div className="company-search-input-wrap">
          <SearchBar
            placeholder="Search by company, role, or location..."
            onSearch={(q) => onFilterChange({ search: q })}
            className="company-search-field"
          />
        </div>

        <div className="company-filter-pills">
          {/* Type Filter */}
          <div className="filter-group">
            <SlidersHorizontal size={15} className="filter-group-icon" />
            <span className="filter-group-label">Type:</span>
            {TYPES.map((t) => (
              <button
                key={t}
                className={`filter-pill ${filters.type === t ? 'active' : ''}`}
                onClick={() => onFilterChange({ type: t })}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="filter-group">
            <Filter size={15} className="filter-group-icon" />
            <span className="filter-group-label">Status:</span>
            {STATUSES.map((s) => (
              <button
                key={s}
                className={`filter-pill ${filters.status === s ? 'active' : ''}`}
                onClick={() => onFilterChange({ status: s })}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="company-search-meta">
        <p className="company-result-count">
          Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong> companies
        </p>
      </div>
    </div>
  );
};

export default CompanySearch;
