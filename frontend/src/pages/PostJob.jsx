
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

function PostJob() {
  const { user, token, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    category: 'Engineering',
    job_type: 'Full-time',
    salary: '',
    description: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          salary: formData.salary || null
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || 'Unable to post job'
        );
      }

      setSuccess('Job posted successfully!');

      setFormData({
        title: '',
        company: '',
        location: '',
        category: 'Engineering',
        job_type: 'Full-time',
        salary: '',
        description: ''
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p>Checking your account...</p>;
  }

  if (!user || user.role !== 'employer') {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Access Denied</h2>
          <p>Only employer accounts can post jobs.</p>
          <button onClick={() => navigate('/')}>
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card post-job-card">
        <h1>Post a Job</h1>
        <p>Find the right talent for your company.</p>

        {error && (
          <div className="auth-error">{error}</div>
        )}

        {success && (
          <div className="post-job-success">{success}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Job Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Python Developer"
            required
          />

          <label>Company Name</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. TechNova"
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Noida or Remote"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="Engineering">Engineering</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Data Science">Data Science</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
          </select>

          <label>Job Type</label>
          <select
            name="job_type"
            value={formData.job_type}
            onChange={handleChange}
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

          <label>Salary</label>
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. ₹5-8 LPA"
          />

          <label>Job Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the responsibilities and requirements..."
            rows={6}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? 'Posting Job...' : 'Publish Job'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
