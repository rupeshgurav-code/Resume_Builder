import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './home.css';

const Home = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: '🎨', title: 'Multiple Themes', desc: 'Choose from Modern, Classic, or Minimal designs' },
    { icon: '👁️', title: 'Live Preview', desc: 'See your resume update in real-time as you type' },
    { icon: '💾', title: 'Auto-Save', desc: 'Your progress is automatically saved locally' },
    { icon: '📥', title: 'PDF Export', desc: 'Download professional PDF resumes instantly' },
    { icon: '🛠️', title: 'Structured Sections', desc: 'Organized sections for all your information' },
    { icon: '📱', title: 'Fully Responsive', desc: 'Works perfectly on all devices' }
  ];

  const steps = [
    { number: '01', title: 'Fill Your Details', desc: 'Enter your personal info, experience, education, and skills' },
    { number: '02', title: 'Preview & Customize', desc: 'See your resume in real-time and choose from multiple themes' },
    { number: '03', title: 'Export & Apply', desc: 'Download as PDF and start applying to your dream job!' }
  ];

  return (
    <div className='Home'>
      <header className="hero-header">
        <div className="hero-content">
          <div className="hero-badge">✨ Create Professional Resumes</div>
          <h1>
            Build Your Perfect
            <span className="gradient-text"> Resume</span>
            <br />In Minutes
          </h1>
          <p className="hero-subtitle">
            Stand out from the crowd with a professionally designed resume. 
            No design skills required.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/builder')}>
              <span>🚀 Start Building Free</span>
            </button>
            <button className="btn-secondary" onClick={() => navigate('/resumepreview')}>
              <span>👁️ Preview Resume</span>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Themes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Resumes</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">📄</div>
          <div className="floating-card card-2">✨</div>
          <div className="floating-card card-3">🎯</div>
        </div>
      </header>

      <section className="features-section">
        <div className="section-header">
          <h2>Everything You Need</h2>
          <p>Powerful features to create the perfect resume</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works-section">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Get started in three simple steps</p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {index < steps.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="themes-section">
        <div className="section-header">
          <h2>Choose Your Style</h2>
          <p>Multiple professional themes to match your personality</p>
        </div>
        <div className="themes-grid">
          <div className="theme-card">
            <div className="theme-preview modern-preview"></div>
            <h3>Modern</h3>
            <p>Clean, professional design with gradient accents perfect for tech and creative roles</p>
          </div>
          <div className="theme-card">
            <div className="theme-preview classic-preview"></div>
            <h3>Classic</h3>
            <p>Traditional format ideal for corporate, finance, and traditional industries</p>
          </div>
          <div className="theme-card">
            <div className="theme-preview minimal-preview"></div>
            <h3>Minimal</h3>
            <p>Simple and elegant design for creative professionals and designers</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Create Your Resume?</h2>
          <p>Join thousands of professionals who have created their perfect resume</p>
          <button className="btn-cta" onClick={() => navigate('/builder')}>
            Start Building Now →
          </button>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <p>Made with ❤️ using React</p>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span>•</span>
            <Link to="/builder">Builder</Link>
            <span>•</span>
            <Link to="/resumepreview">Preview</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;