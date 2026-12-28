
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';
import './SavedJobs.css';

const API_URL = 'http://127.0.0.1:8000';

function SavedJobs() {
  const { user, token, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removingId, setRemovingId] = useState(null);

  // Fetch saved jobs from FastAPI
  useEffect(() => {
    if (authLoading) return;

    if (!user || !token) {
      navigate('/login');
      return;
    }

    if (user.role !== 'candidate') {
      setError('Saved jobs are available only for candidate accounts.');
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchSavedJobs = async () => {
      setLoading(true);
      setError('');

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
          setJobs(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchSavedJobs();

    return () => {
      cancelled = true;
    };
  }, [user, token, authLoading, navigate]);

  // Remove a saved job
  const handleRemove = async (jobId) => {
    setError('');
    setRemovingId(jobId);

    try {
      const response = await fetch(
        `${API_URL}/jobs/${jobId}/save`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to remove saved job');
      }

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job.id !== jobId)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="saved-page">
        <p className="saved-loading">Loading your saved jobs...</p>
      </div>
    );
  }

  if (!user || user.role !== 'candidate') {
    return (
      <div className="saved-page">
        <div className="saved-empty">
          <h2>Access unavailable</h2>
          <p>Saved jobs are available for candidate accounts.</p>
          <button onClick={() => navigate('/')}>
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="saved-page">
      <div className="saved-container">

        <div className="saved-header">
          <div>
            <span className="saved-eyebrow">YOUR COLLECTION</span>
            <h1>My Saved Jobs</h1>
            <p>
              Keep track of opportunities you're interested in.
            </p>
          </div>

          <div className="saved-count">
            <strong>{jobs.length}</strong>
            <span>Saved Jobs</span>
          </div>
        </div>

        {error && (
          <div className="saved-error">
            {error}
          </div>
        )}

        {jobs.length === 0 && !error ? (
          <div className="saved-empty">
            <div className="saved-empty-icon">♡</div>
            <h2>No saved jobs yet</h2>
            <p>
              When you find an interesting opportunity, save it here
              to easily find it later.
            </p>
            <button onClick={() => navigate('/')}>
              Explore Jobs
            </button>
          </div>
        ) : (
          <div className="saved-grid">
            {jobs.map((job) => (
              <article className="saved-card" key={job.id}>
                <div className="saved-card-top">
                  <div className="saved-company-avatar">
                    {job.company?.charAt(0).toUpperCase()}
                  </div>

                  <button
                    className="saved-remove"
                    onClick={() => handleRemove(job.id)}
                    disabled={removingId === job.id}
                  >
                    {removingId === job.id ? 'Removing...' : 'Remove'}
                  </button>
                </div>

                <h2>{job.title}</h2>

                <p className="saved-company">
                  {job.company}
                </p>

                <div className="saved-details">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.job_type}</span>
                  <span>💰 {job.salary || 'Salary not disclosed'}</span>
                </div>

                <div className="saved-tags">
                  <span>{job.category}</span>
                </div>

                <div className="saved-card-footer">
                  <span>
                    {job.created_at
                      ? new Date(job.created_at).toLocaleDateString()
                      : 'Recently posted'}
                  </span>

                  <button
                    onClick={() => navigate('/')}
                    className="saved-view-button"
                  >
                    Explore Jobs →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}

export default SavedJobs;
