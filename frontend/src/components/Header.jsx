import './Header.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';

function Header() {
    
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <span className="brand-orbit" aria-hidden="true" />
          <span className="brand-name">
            Job<span>Orbit</span>
          </span>
        </a>


<button
  type="button"
  className="saved-jobs-btn"
  onClick={() => navigate('/saved-jobs')}
>
  Saved Jobs
</button>






        <nav className="nav-links" aria-label="Main navigation">
          <a href="#jobs">Find Jobs</a>
          <a href="#categories">Categories</a>
          <a href="#post-job">Post a Job</a>
        </nav>

        
      
        <div className="header-actions">
          

{!loading && (
  user ? (
    <>
      <span>Welcome, {user.name}</span>

      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => {
          logout();
          navigate('/');
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => navigate('/login')}
      >
        Sign In
      </button>

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => navigate('/signup')}
      >
        Get Started
      </button>
     
    </>
  )
)}



        </div>
      </div>
    </header>
  );
}

export default Header;
