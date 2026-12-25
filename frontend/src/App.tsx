
import {
  ArrowRight,
  ArrowUpRight,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  FileSearch,
  Activity,
  Eye,
  Menu,
  LockKeyhole,
  Clock3,
} from "lucide-react";

import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <div className="logo-icon">
            <ScanFace size={25} />
          </div>
          <span>Truth<span className="accent">Lens</span></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="#login" className="login-link">Log in</a>
          <a href="#get-started" className="nav-button">
            Get started <ArrowUpRight size={16} />
          </a>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={24} />
        </button>
      </nav>

      {/* Hero */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              <span>AI-powered image analysis</span>
            </div>

            <h1>
              Look beyond
              <br />
              what you <span className="gradient-text">see.</span>
            </h1>

            <p className="hero-description">
              In a world where images can be created or manipulated by AI,
              knowing what you're looking at matters. TruthLens helps you
              examine images through intelligent visual analysis.
            </p>

            <div className="hero-buttons">
              <a href="#get-started" className="primary-button">
                Explore TruthLens <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="secondary-button">
                See how it works
              </a>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={17} />
              <span>Built for smarter and more informed image analysis</span>
            </div>
          </div>

          {/* Visual illustration */}
          <div className="hero-visual">
            <div className="visual-glow" />

            <div className="scan-card">
              <div className="scan-card-header">
                <div>
                  <span className="small-label">TRUTHLENS</span>
                  <h3>Image inspection</h3>
                </div>
                <span className="live-indicator">
                  <span /> ANALYSIS PREVIEW
                </span>
              </div>

              <div className="scan-image">
                <div className="scan-corner top-left" />
                <div className="scan-corner top-right" />
                <div className="scan-corner bottom-left" />
                <div className="scan-corner bottom-right" />

                <div className="scan-symbol">
                  <ScanFace size={100} strokeWidth={1} />
                </div>

                <div className="scan-line" />
                <div className="scan-center-label">
                  VISUAL ANALYSIS PREVIEW
                </div>
              </div>

              <div className="scan-details">
                <div className="detail-item">
                  <span className="detail-icon">
                    <Eye size={18} />
                  </span>
                  <div>
                    <strong>Face detection</strong>
                    <small>Face localisation and counting</small>
                  </div>
                  <span className="detail-status">Available</span>
                </div>

                <div className="detail-item">
                  <span className="detail-icon purple">
                    <Sparkles size={18} />
                  </span>
                  <div>
                    <strong>AI image detection</strong>
                    <small>Image authenticity indicators</small>
                  </div>
                  <span className="detail-status">Available</span>
                </div>
              </div>

              <div className="preview-note">
                <Activity size={15} />
                <span>Illustrative interface preview — no image has been analysed.</span>
              </div>
            </div>

            <div className="floating-chip chip-one">
              <ShieldCheck size={17} />
              Intelligent analysis
            </div>

            <div className="floating-chip chip-two">
              <ScanFace size={17} />
              Face localisation
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>Understand what's inside an image.</h2>
            <p>
              Two focused analysis capabilities designed to help you
              investigate digital images.
            </p>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon">
                <ScanFace size={27} />
              </div>
              <h3>Face Detection</h3>
              <p>
                Locate faces in an uploaded image and identify how many
                faces are present.
              </p>
              <a href="#get-started">
                Explore feature <ArrowUpRight size={16} />
              </a>
            </article>

            <article className="feature-card">
              <div className="feature-icon purple">
                <Sparkles size={27} />
              </div>
              <h3>AI Image Detection</h3>
              <p>
                Examine visual patterns and estimate whether an image
                may contain AI-generated characteristics.
              </p>
              <a href="#get-started">
                Explore feature <ArrowUpRight size={16} />
              </a>
            </article>

            <article className="feature-card">
              <div className="feature-icon blue">
                <FileSearch size={27} />
              </div>
              <h3>Detailed Reports</h3>
              <p>
                View analysis results, confidence information and
                findings together in an organised report.
              </p>
              <a href="#get-started">
                Explore feature <ArrowUpRight size={16} />
              </a>
            </article>
          </div>
        </section>

        {/* How it works */}
        <section className="workflow-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-tag">SIMPLE WORKFLOW</span>
            <h2>Three steps. Clearer insights.</h2>
            <p>
              A straightforward process for examining digital images.
            </p>
          </div>

          <div className="workflow-grid">
            <div className="workflow-step">
              <span className="step-number">01</span>
              <div className="workflow-icon">
                <UploadCloud size={28} />
              </div>
              <h3>Upload an image</h3>
              <p>Select an image you want to examine.</p>
            </div>

            <div className="workflow-step">
              <span className="step-number">02</span>
              <div className="workflow-icon">
                <Activity size={28} />
              </div>
              <h3>Analyse the image</h3>
              <p>Run the available visual analysis tools.</p>
            </div>

            <div className="workflow-step">
              <span className="step-number">03</span>
              <div className="workflow-icon">
                <FileSearch size={28} />
              </div>
              <h3>Review the report</h3>
              <p>Explore findings and their confidence information.</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="about-section" id="about">
          <div className="about-content">
            <span className="section-tag">ABOUT TRUTHLENS</span>
            <h2>
              Technology that helps you
              <span className="gradient-text"> look closer.</span>
            </h2>
            <p>
              TruthLens is an image analysis project focused on face
              detection and AI-generated image identification. Our goal
              is to make visual analysis easier to understand through
              clear findings and organised reports.
            </p>
            <a href="#get-started" className="primary-button">
              Discover TruthLens <ArrowRight size={18} />
            </a>
          </div>

          <div className="about-points">
            <div>
              <LockKeyhole size={22} />
              <span>
                <strong>Thoughtful analysis</strong>
                <small>Clear and structured visual findings.</small>
              </span>
            </div>
            <div>
              <Activity size={22} />
              <span>
                <strong>Confidence information</strong>
                <small>Understand the uncertainty in results.</small>
              </span>
            </div>
            <div>
              <Clock3 size={22} />
              <span>
                <strong>Detection history</strong>
                <small>Keep track of previous analyses.</small>
              </span>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section" id="get-started">
          <div className="cta-glow" />
          <span className="section-tag">TAKE A CLOSER LOOK</span>
          <h2>See images with a little more insight.</h2>
          <p>
            Explore the capabilities of TruthLens and understand
            digital images more carefully.
          </p>
          <a href="#home" className="primary-button">
            Back to top <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          <div className="logo-icon">
            <ScanFace size={22} />
          </div>
          <span>Truth<span className="accent">Lens</span></span>
        </a>

        <p>Look beyond what you see.</p>

        <span className="copyright">
          © {new Date().getFullYear()} TruthLens. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default App;
