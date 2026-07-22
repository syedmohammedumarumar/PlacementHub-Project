import React from 'react';
import { Search, Filter, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Input, Select, Button } from '../../../../components';
import './StudentFilter.css';

const departmentOptions = [
  { value: 'ALL', label: 'All Departments' },
  { value: 'CSE', label: 'Computer Science (CSE)' },
  { value: 'IT', label: 'Information Tech (IT)' },
  { value: 'ECE', label: 'Electronics (ECE)' },
  { value: 'EEE', label: 'Electrical (EEE)' },
  { value: 'MECH', label: 'Mechanical (MECH)' },
  { value: 'CIVIL', label: 'Civil Eng (CIVIL)' },
];

const statusOptions = [
  { value: 'ALL', label: 'All Statuses' },
  { value: 'Placed', label: 'Placed Students' },
  { value: 'In Process', label: 'In Selection Process' },
  { value: 'Unplaced', label: 'Unplaced Students' },
];

const batchOptions = [
  { value: 'ALL', label: 'All Batches' },
  { value: '2026', label: 'Batch of 2026' },
  { value: '2025', label: 'Batch of 2025' },
  { value: '2024', label: 'Batch of 2024' },
];

const cgpaOptions = [
  { value: '0', label: 'Any CGPA' },
  { value: '9', label: '9.0+ CGPA' },
  { value: '8', label: '8.0+ CGPA' },
  { value: '7', label: '7.0+ CGPA' },
  { value: '6', label: '6.0+ CGPA' },
];

export const StudentFilter = ({
  searchTerm,
  setSearchTerm,
  department,
  setDepartment,
  status,
  setStatus,
  batch,
  setBatch,
  minCgpa,
  setMinCgpa,
  totalResults,
  onReset
}) => {
  const isFiltered =
    searchTerm || department !== 'ALL' || status !== 'ALL' || batch !== 'ALL' || minCgpa !== '0';

  return (
    <div className="student-filter-bar">
      <div className="student-filter-top">
        <div className="student-search-input-wrap">
          <Input
            placeholder="Search by student name, USN, email, or skill (e.g. React)..."
            leftIcon={<Search size={16} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            clearable
            onClear={() => setSearchTerm('')}
          />
        </div>
      </div>

      <div className="student-filter-grid">
        <Select
          label="Department"
          options={departmentOptions}
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <Select
          label="Placement Status"
          options={statusOptions}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <Select
          label="Graduation Batch"
          options={batchOptions}
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
        />

        <Select
          label="Minimum CGPA"
          options={cgpaOptions}
          value={minCgpa}
          onChange={(e) => setMinCgpa(e.target.value)}
        />
      </div>

      <div className="student-filter-actions">
        <span>
          Showing <strong>{totalResults}</strong> student records
        </span>

        {isFiltered && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw size={14} />}
            onClick={onReset}
          >
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default StudentFilter;
