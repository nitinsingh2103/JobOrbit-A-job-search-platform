
import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/mockJobs';
import './Body.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

const API_URL = 'http://127.0.0.1:8000';

function Body() {
  const navigate = useNavigate();

  // Authentication information
  const { user, token, loading: authLoading } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [page, setPage] = useState(1);
  const limit = 10;

  // Saved job information
  const [savedIds, setSavedIds] = useState([]);
  const [savedLoading, setSavedLoading] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [savingIds, setSavingIds] = useState([]);

  // Fetch jobs from FastAPI
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (searchTerm.trim()) {
          params.append('search', searchTerm.trim());
        }

        if (locationTerm.trim()) {
          params.append('location', locationTerm.trim());
        }

        if (activeCategory !== 'All' && activeCategory !== 'Remote') {
          params.append('category', activeCategory);
        }

        if (activeCategory === 'Remote') {
          params.set('location', 'Remote');
        }

        params.append('page', page);
        params.append('limit', limit);

        const response = await fetch(
          `${API_URL}/jobs/search?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        setJobs(data);

      } catch (err) {
        setError(err.message || 'Unable to fetch jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [searchTerm, locationTerm, activeCategory, page]);

  // Fetch saved jobs when a candidate is logged in
  useEffect(() => {
    if (authLoading) return;

    if (!user || user.role !== 'candidate' || !token) {
      setSavedIds([]);
      return;
    }

    let cancelled = false;

    const fetchSavedJobs = async () => {
      setSavedLoading(true);
      setSaveError('');

      try {
        const response = await fetch(`${API_URL}/saved-jobs`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || 'Unable to fetch saved jobs');
        }

        if (!cancelled) {
          setSavedIds(data.map((job) => job.id));
        }

      } catch (err) {
        if (!cancelled) {
          setSaveError(err.message);
        }
      } finally {
        if (!cancelled) {
          setSavedLoading(false);
        }
      }
    };

    fetchSavedJobs();

    return () => {
      cancelled = true;
    };
  }, [user, token, authLoading]);

  // Save or remove a job
  const toggleSave = async (jobId) => {
    setSaveError('');

    // Check login
    if (!user || !token) {
      navigate('/login');
      return;
    }

    // Only candidates can save jobs
    if (user.role !== 'candidate') {
      setSaveError('Only candidate accounts can save jobs.');
      return;
    }

    if (savingIds.includes(jobId)) return;

    const isSaved = savedIds.includes(jobId);

    setSavingIds((prev) => [...prev, jobId]);

    try {
      const response = await fetch(
        `${API_URL}/jobs/${jobId}/save`,
        {
          method: isSaved ? 'DELETE' : 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to update saved job');
      }

      if (isSaved) {
        setSavedIds((prev) =>
          prev.filter((id) => id !== jobId)
        );
      } else {
        setSavedIds((prev) => [...prev, jobId]);
      }

    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSavingIds((prev) =>
        prev.filter((id) => id !== jobId)
      );
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setPage(1);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setLocationTerm('');
    setActiveCategory('All');
    setPage(1);
  };

  return (
    <main className="body-main" id="top">

      {/* Hero & Search */}
      <section className="hero">
        <div className="container hero-content">
          <span className="hero-badge">Tech &amp; Product Careers</span>

          <h1 className="hero-title">
            Launch Your Career Into the Right <span>Orbit</span>
          </h1>

          <p className="hero-subtitle">
            Discover curated roles from fast-growing teams. Simple search,
            clean listings, and direct applications.
          </p>

          <form className="search-bar" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="search-input"
              placeholder="Job title, keyword, or company..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              aria-label="Search jobs"
            />

            <div className="search-divider" aria-hidden="true" />

            <input
              type="text"
              className="search-input"
              placeholder="Location (e.g. Remote, NY)"
              value={locationTerm}
              onChange={(e) => {
                setLocationTerm(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by location"
            />

            <button type="submit" className="btn btn-primary search-btn">
              Search Jobs
            </button>
          </form>

          <div className="hero-stats">
            <div>
              <strong>{jobs.length}+</strong>
              <span>Jobs on this page</span>
            </div>
            <div>
              <strong>Real-time</strong>
              <span>Job Listings</span>
            </div>
            <div>
              <strong>Fast</strong>
              <span>Job Search</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories & Job Cards */}
      <section className="jobs-section" id="jobs">
        <div className="container">

          <div className="section-header" id="categories">
            <div>
              <h2>Featured Opportunities</h2>
              <p>Showing {jobs.length} matching roles</p>
            </div>

            <div className="category-pills" role="tablist">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`pill ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => {
                    setActiveCategory(category);
                    setPage(1);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {loading && <p>Loading jobs...</p>}

          {error && (
            <div className="empty-state">
              <p>Error: {error}</p>
              <button
                className="btn btn-outline"
                onClick={() => setPage(1)}
              >
                Reset page
              </button>
            </div>
          )}

          {saveError && (
            <p className="auth-error">{saveError}</p>
          )}

          {savedLoading && (
            <p>Loading your saved jobs...</p>
          )}

          {!loading && !error && jobs.length > 0 && (
            <div className="jobs-grid">
              {jobs.map((job) => {
                const isSaved = savedIds.includes(job.id);
                const isSaving = savingIds.includes(job.id);

                const posted = job.created_at
                  ? new Date(job.created_at).toLocaleDateString()
                  : 'Recently posted';

                const tags = [job.category, job.job_type].filter(Boolean);

                return (
                  <article className="job-card" key={job.id}>
                    <div className="job-card-top">
                      <div className="company-avatar">
                        {job.company.charAt(0)}
                      </div>

                      <button
                        type="button"
                        className={`save-btn ${
                          isSaved ? 'saved' : ''
                        }`}
                        onClick={() => toggleSave(job.id)}
                        disabled={isSaving || savedLoading}
                      >
                        {isSaving
                          ? 'Saving...'
                          : isSaved
                            ? 'Saved'
                            : 'Save'}
                      </button>
                    </div>

                    <h3 className="job-title">{job.title}</h3>

                    <p className="job-company">
                      {job.company} &bull; {job.location}
                    </p>

                    <div className="job-meta">
                      <span>{job.job_type}</span>
                      <span>{job.salary || 'Salary not disclosed'}</span>
                    </div>

                    <div className="job-tags">
                      {tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="job-card-footer">
                      <span className="posted-time">{posted}</span>

                      <button type="button" className="btn btn-outline">
                        Apply Now
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="empty-state">
              <p>No jobs match your current search.</p>

              <button
                type="button"
                className="btn btn-outline"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="pagination">
            <button
              type="button"
              className="btn btn-outline"
              disabled={page === 1 || loading}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span>Page {page}</span>

            <button
              type="button"
              className="btn btn-outline"
              disabled={jobs.length < limit || loading}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>

        </div>
      </section>

      {/* Employer CTA */}
      <section className="cta-section" id="post-job">
        <div className="container cta-box">
          <div>
            <h2>Hiring for your team?</h2>
            <p>
              Post your open roles on JobOrbit and reach qualified candidates
              in minutes.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/post-job')}
          >
            Post a Job
          </button>
        </div>
      </section>

    </main>
  );
}

export default Body;
