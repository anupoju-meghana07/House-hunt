import React from 'react';
import { SlidersHorizontal, RotateCcw, ArrowUpDown } from 'lucide-react';

const BHK_OPTIONS = ['all', '1BHK', '2BHK', '3BHK'];
const FURNISHING_OPTIONS = [
  'all',
  'Fully Furnished',
  'Semi-Furnished',
  'Unfurnished',
];

export default function FilterBar({
  typeFilter,
  onTypeChange,
  furnishingFilter,
  onFurnishingChange,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">
          <SlidersHorizontal size={15} />
          Home Type
        </span>
        <div className="pill-row">
          {BHK_OPTIONS.map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-pill ${typeFilter === type ? 'active' : ''}`}
              onClick={() => onTypeChange(type)}
            >
              {type === 'all' ? 'All Types' : type}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-controls-right">
        <select
          className="compact-select"
          value={furnishingFilter}
          onChange={(e) => onFurnishingChange(e.target.value)}
          aria-label="Filter by furnishing"
        >
          {FURNISHING_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'all' ? 'All Furnishing' : opt}
            </option>
          ))}
        </select>

        <div className="sort-wrap">
          <ArrowUpDown size={14} />
          <select
            className="compact-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort listings"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn-reset"
            onClick={onResetFilters}
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        )}

        <span className="results-counter">
          <strong>{resultCount}</strong> {resultCount === 1 ? 'home' : 'homes'}
        </span>
      </div>
    </div>
  );
}
