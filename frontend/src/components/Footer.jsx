import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-orbit" aria-hidden="true" />
            <span className="brand-name">
              Job<span>Orbit</span>
            </span>
          </div>
          <p>
            Connecting talented builders with forward-thinking companies around
            the world.
          </p>
        </div>

        <div className="footer-column">
          <h4>Candidates</h4>
          <a href="#jobs">Browse Jobs</a>
          <a href="#categories">Job Categories</a>
          <a href="#top">Saved Roles</a>
        </div>

        <div className="footer-column">
          <h4>Employers</h4>
          <a href="#post-job">Post a Job</a>
          <a href="#top">Pricing</a>
          <a href="#top">Hiring Guide</a>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <a href="#top">About Us</a>
          <a href="#top">Contact</a>
          <a href="#top">Privacy Policy</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} JobOrbit. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
