import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './resumepreview.css';

const ResumePreview = () => {
  const navigate = useNavigate();
  const resumeRef = useRef(null);
  const [theme, setTheme] = useState('modern');
  const [isExporting, setIsExporting] = useState(false);
  
  const formData = JSON.parse(localStorage.getItem('resumeData')) || {
    personal: {},
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: []
  };

  const personal = formData.personal || {};
  const education = formData.education || [];
  const experience = formData.experience || [];
  const skills = formData.skills || [];
  const projects = formData.projects || [];
  const certifications = formData.certifications || [];

  if (!personal.name) {
    return (
      <div className="resume-preview-container">
        <div className="resume-preview empty">
          <h2>No Resume Data Available</h2>
          <p>Please fill out the form first to preview your resume.</p>
          <button className="btn-primary" onClick={() => navigate('/builder')}>
            Go to Builder
          </button>
        </div>
      </div>
    );
  }

  const handleExportPDF = async () => {
    if (!resumeRef.current) return;
    
    setIsExporting(true);
    try {
      // Add PDF-specific class for better rendering
      resumeRef.current.classList.add('pdf-export');
      
      // Wait a moment for CSS to apply
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const canvas = await html2canvas(resumeRef.current, {
        scale: 3, // Higher scale for better text quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        letterRendering: true,
        allowTaint: false,
        windowWidth: resumeRef.current.scrollWidth,
        windowHeight: resumeRef.current.scrollHeight,
        onclone: (clonedDoc) => {
          // Get the cloned window and document
          const clonedWindow = clonedDoc.defaultView || clonedDoc.parentWindow;
          const clonedElement = clonedDoc.querySelector('.resume-preview');
          
          if (clonedElement) {
            // Force white background and black text on root element
            clonedElement.style.backgroundColor = '#ffffff';
            clonedElement.style.color = '#000000';
            clonedElement.style.opacity = '1';
            clonedElement.style.filter = 'none';
            
            // Get all elements in the cloned document
            const allElements = clonedElement.querySelectorAll('*');
            
            allElements.forEach(el => {
              // Remove all gradient and background-clip effects first
              el.style.background = 'none';
              el.style.backgroundImage = 'none';
              el.style.backgroundClip = 'unset';
              el.style.webkitBackgroundClip = 'unset';
              
              // FORCE ALL TEXT ELEMENTS TO BLACK - no exceptions
              // Check if element is a text-containing element
              const isTextElement = el.tagName && [
                'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 
                'SPAN', 'DIV', 'A', 'LI', 'TD', 'TH', 
                'LABEL', 'STRONG', 'B', 'EM', 'I', 'U'
              ].includes(el.tagName);
              
              // If element has text content OR is a text element, force to black
              if (isTextElement || (el.textContent && el.textContent.trim().length > 0)) {
                el.style.color = '#000000';
                el.style.opacity = '1';
                el.style.webkitTextFillColor = '#000000';
                el.style.filter = 'none';
              }
            });
            
            // Specifically target header and all text elements
            const textSelectors = [
              '.resume-header h1',
              '.resume-header *',
              '.section-title',
              '.item-title',
              '.item-company',
              '.item-description',
              '.item-meta',
              '.contact-info',
              '.contact-info *',
              '.summary-text',
              '.skill-badge',
              '.social-links a',
              'p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'li'
            ];
            
            textSelectors.forEach(selector => {
              const elements = clonedElement.querySelectorAll(selector);
              elements.forEach(el => {
                el.style.color = '#000000';
                el.style.opacity = '1';
                el.style.webkitTextFillColor = '#000000';
                el.style.background = 'none';
                el.style.backgroundImage = 'none';
                el.style.backgroundClip = 'unset';
                el.style.webkitBackgroundClip = 'unset';
                el.style.filter = 'none';
              });
            });
          }
        }
      });
      
      // Remove PDF class after capture
      resumeRef.current.classList.remove('pdf-export');
      
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Calculate dimensions maintaining aspect ratio
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min((pdfWidth - 20) / imgWidth, (pdfHeight - 20) / imgHeight); // 10mm margin on each side
      const finalWidth = imgWidth * ratio;
      const finalHeight = imgHeight * ratio;
      
      // Center the image
      const imgX = (pdfWidth - finalWidth) / 2;
      const imgY = 10; // 10mm top margin
      
      // Handle multi-page if content is too long
      let heightLeft = finalHeight;
      let position = imgY;
      
      pdf.addImage(imgData, 'PNG', imgX, position, finalWidth, finalHeight);
      heightLeft -= pdfHeight - 20;
      
      while (heightLeft > 0) {
        position = heightLeft - finalHeight + 10;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', imgX, position, finalWidth, finalHeight);
        heightLeft -= pdfHeight - 20;
      }
      
      pdf.save(`${personal.name || 'resume'}-resume.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      if (resumeRef.current) {
        resumeRef.current.classList.remove('pdf-export');
      }
      alert('Failed to generate PDF. Using print instead.');
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div className="resume-preview-container">
      <div className="preview-controls">
        <button className="btn-back" onClick={() => navigate('/builder')}>
          ← Back to Builder
        </button>
        <div className="theme-selector">
          <label>Theme:</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="modern">Modern</option>
            <option value="classic">Classic</option>
            <option value="minimal">Minimal</option>
          </select>
        </div>
        <button className="btn-export" onClick={handleExportPDF} disabled={isExporting}>
          {isExporting ? '⏳ Generating...' : '📄 Export PDF'}
        </button>
      </div>

      <div className={`resume-preview theme-${theme}`} ref={resumeRef}>
        <header className="resume-header">
          <div className="header-content">
            <h1>{personal.name}</h1>
            <div className="contact-info">
              {personal.email && <span>📧 {personal.email}</span>}
              {personal.phone && <span>📱 {personal.phone}</span>}
              {personal.location && <span>📍 {personal.location}</span>}
            </div>
            <div className="social-links">
              {personal.linkedin && (
                <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {personal.github && (
                <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {personal.website && (
                <a href={personal.website.startsWith('http') ? personal.website : `https://${personal.website}`} target="_blank" rel="noopener noreferrer">
                  Website
                </a>
              )}
            </div>
          </div>
        </header>

        {personal.summary && (
          <section className="resume-section summary-section">
            <h2 className="section-title">Professional Summary</h2>
            <p className="summary-text">{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Work Experience</h2>
            {experience.map((exp, index) => (
              <div key={index} className="experience-item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">{exp.position}</h3>
                    <p className="item-company">{exp.company}</p>
                  </div>
                  <div className="item-meta">
                    {exp.startDate && <span>{formatDate(exp.startDate)}</span>}
                    {exp.startDate && exp.endDate && <span> - </span>}
                    {exp.endDate ? <span>{formatDate(exp.endDate)}</span> : exp.startDate && <span>Present</span>}
                    {exp.location && <span className="location">📍 {exp.location}</span>}
                  </div>
                </div>
                {exp.description && (
                  <p className="item-description">{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Education</h2>
            {education.map((edu, index) => (
              <div key={index} className="education-item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">{edu.degree} {edu.field && `in ${edu.field}`}</h3>
                    <p className="item-company">{edu.school}</p>
                  </div>
                  <div className="item-meta">
                    {edu.startDate && <span>{formatDate(edu.startDate)}</span>}
                    {edu.startDate && edu.endDate && <span> - </span>}
                    {edu.endDate && <span>{formatDate(edu.endDate)}</span>}
                    {edu.gpa && <span className="gpa">GPA: {edu.gpa}</span>}
                  </div>
                </div>
                {edu.description && (
                  <p className="item-description">{edu.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <span key={index} className="skill-badge">{skill}</span>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Projects</h2>
            {projects.map((proj, index) => (
              <div key={index} className="project-item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">
                      {proj.name}
                      {proj.link && (
                        <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="project-link">
                          🔗
                        </a>
                      )}
                    </h3>
                    {proj.technologies && (
                      <p className="item-tech">{proj.technologies}</p>
                    )}
                  </div>
                  {proj.startDate && (
                    <div className="item-meta">
                      {formatDate(proj.startDate)} {proj.endDate && `- ${formatDate(proj.endDate)}`}
                    </div>
                  )}
                </div>
                {proj.description && (
                  <p className="item-description">{proj.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Certifications</h2>
            {certifications.map((cert, index) => (
              <div key={index} className="certification-item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">{cert.name}</h3>
                    {cert.issuer && <p className="item-company">{cert.issuer}</p>}
                  </div>
                  {cert.date && (
                    <div className="item-meta">
                      {formatDate(cert.date)}
                    </div>
                  )}
                </div>
                {cert.link && (
                  <a href={cert.link.startsWith('http') ? cert.link : `https://${cert.link}`} target="_blank" rel="noopener noreferrer" className="cert-link">
                    View Credential
                  </a>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;