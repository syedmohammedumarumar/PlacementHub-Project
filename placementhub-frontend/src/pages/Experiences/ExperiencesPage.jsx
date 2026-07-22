import React, { useState, useEffect } from 'react';
import interviewService from '../../services/interviewService';
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard';
import ExperienceDetailsModal from '../../components/ExperienceDetailsModal/ExperienceDetailsModal';
import SearchBar from '../../components/SearchBar/SearchBar';
import EmptyState from '../../components/EmptyState/EmptyState';
import { Sparkles, HelpCircle } from 'lucide-react';
import './ExperiencesPage.css';

const ExperiencesPage = () => {
  const [experiences, setExperiences] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    company: 'All',
    verdict: 'All',
    difficulty: 'All'
  });

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const data = await interviewService.getExperiences(filters);
      setExperiences(data);
    } catch (err) {
      console.error('Failed to fetch experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, [filters]);

  const handleSearch = (query) => {
    setFilters((prev) => ({ ...prev, search: query }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Get unique companies list dynamically from mock data to feed filter options
  const companiesList = ['All', 'Google', 'Microsoft', 'Amazon', 'TCS'];

  return (
    <div className="experiences-page-container fade-in">
      <div className="experiences-header-section">
        <h1>
          <Sparkles className="sparkle-icon" size={24} />
          Interview Experiences
        </h1>
        <p className="subtitle">
          Real interview journeys shared by students. Learn about rounds, challenges, and tips to ace your target company.
        </p>
      </div>

      <div className="filters-bar glass">
        <SearchBar
          placeholder="Search by student, company, role..."
          value={filters.search}
          onSearch={handleSearch}
          className="experiences-search"
        />

        <div className="select-filters">
          <div className="filter-group">
            <label htmlFor="company">Company</label>
            <select
              id="company"
              name="company"
              value={filters.company}
              onChange={handleFilterChange}
            >
              {companiesList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="verdict">Verdict</label>
            <select
              id="verdict"
              name="verdict"
              value={filters.verdict}
              onChange={handleFilterChange}
            >
              <option value="All">All Statuses</option>
              <option value="Offered">Offered</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="difficulty">Difficulty</label>
            <select
              id="difficulty"
              name="difficulty"
              value={filters.difficulty}
              onChange={handleFilterChange}
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading experiences...</p>
        </div>
      ) : experiences.length === 0 ? (
        <EmptyState
          icon={<HelpCircle size={48} />}
          title="No Experiences Found"
          description="Try broadening your search term or selecting different filters."
        />
      ) : (
        <div className="experiences-grid">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} onViewDetails={setSelectedExperience} />
          ))}
        </div>
      )}

      {selectedExperience && (
        <ExperienceDetailsModal
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}
    </div>
  );
};

export default ExperiencesPage;
