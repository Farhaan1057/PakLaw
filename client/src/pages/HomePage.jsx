
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            PAKISTAN LEGAL RESEARCH PLATFORM
          </span>

          <h1>
            Understand the law.
            <br />
            <span>Manage your cases.</span>
          </h1>

          <p className="hero-description">
            PakLaw is designed to bring selected Pakistani
            legislation, legal research and case management
            together in one organized platform.
          </p>

          <div className="hero-actions">
            <Link to="/platform" className="primary-button">
              Explore the platform
              <span aria-hidden="true">→</span>
            </Link>

            <Link to="/users" className="secondary-button">
              Discover user roles
            </Link>
          </div>

          <div className="hero-note">
            Built around the Pakistan Penal Code and practical
            case management workflows.
          </div>
        </div>

        <div className="hero-aside">
          <div className="aside-top">
            <span>01 / THE PLATFORM</span>
            <span>PAKISTAN</span>
          </div>

          <div className="aside-main">
            <span className="aside-label">A more organized way to work with</span>
            <h2>Legal information and case records.</h2>
            <div className="aside-line" />
            <p>
              Structured legislation, traceable section
              versions and organized case workspaces.
            </p>
          </div>

          <div className="aside-bottom">
            <span>RESEARCH</span>
            <span>DOCUMENTATION</span>
            <span>CASE MANAGEMENT</span>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="section-heading">
          <span className="eyebrow">THE IDEA</span>
          <h2>Legal work deserves better organization.</h2>
        </div>

        <div className="intro-copy">
          <p>
            Finding relevant legal provisions, keeping track
            of their versions and organizing case documents
            can become difficult when information is scattered.
          </p>

          <p>
            PakLaw aims to provide a centralized environment
            where legal information and case-related records
            can be managed systematically.
          </p>

          <Link to="/platform" className="text-link">
            How the platform is designed <span>→</span>
          </Link>
        </div>
      </section>

      <section className="feature-section">
        <div className="section-heading">
          <span className="eyebrow">CORE AREAS</span>
          <h2>Three parts of one platform.</h2>
          <p>
            The proposed system brings together legal
            information, case records and controlled access.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <h3>Legal research</h3>
            <p>
              Search selected Pakistan Penal Code provisions
              using section numbers, keywords and categories.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-number">02</span>
            <h3>Case management</h3>
            <p>
              Organize case workspaces, documents and links
              to relevant legal section versions.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-number">03</span>
            <h3>Controlled sharing</h3>
            <p>
              Support read-only case sharing between citizens
              and lawyers, including the ability to revoke access.
            </p>
          </article>
        </div>
      </section>

      <section className="closing-section">
        <div>
          <span className="eyebrow">EXPLORE PAKLAW</span>
          <h2>Designed around real legal workflows.</h2>
        </div>

        <Link to="/users" className="primary-button">
          Explore user roles <span>→</span>
        </Link>
      </section>
    </>
  );
}

export default HomePage;
