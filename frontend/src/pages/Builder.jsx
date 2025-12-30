import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './builder.css';

const Builder = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('personal');
  const [formData, setFormData] = useState({
    personal: {
      name: '', 
      email: '', 
      phone: '', 
      linkedin: '', 
      github: '',
      website: '',
      location: '',
      summary: ''
    },
    education: [{ school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' }],
    experience: [{ company: '', position: '', startDate: '', endDate: '', location: '', description: '' }],
    skills: [],
    projects: [{ name: '', description: '', technologies: '', link: '', startDate: '', endDate: '' }],
    certifications: [{ name: '', issuer: '', date: '', link: '' }],
    theme: 'modern'
  });

  useEffect(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
      } catch (e) {
        console.error('Error parsing saved data');
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('resumeData', JSON.stringify(formData));
    }, 500);
    return () => clearTimeout(timer);
  }, [formData]);

  const handlePersonalChange = (e) => {
    setFormData({
      ...formData,
      personal: { ...formData.personal, [e.target.name]: e.target.value }
    });
  };

  const handleArrayChange = (section, index, field, value) => {
    const newArray = [...formData[section]];
    newArray[index] = { ...newArray[index], [field]: value };
    setFormData({ ...formData, [section]: newArray });
  };

  const addArrayItem = (section) => {
    const templates = {
      education: { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' },
      experience: { company: '', position: '', startDate: '', endDate: '', location: '', description: '' },
      projects: { name: '', description: '', technologies: '', link: '', startDate: '', endDate: '' },
      certifications: { name: '', issuer: '', date: '', link: '' }
    };
    setFormData({
      ...formData,
      [section]: [...formData[section], templates[section]]
    });
  };

  const removeArrayItem = (section, index) => {
    const newArray = formData[section].filter((_, i) => i !== index);
    setFormData({ ...formData, [section]: newArray });
  };

  const handleSkillAdd = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, e.target.value.trim()]
      });
      e.target.value = '';
    }
  };

  const removeSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index)
    });
  };

  const handleSave = async () => {
    try {
      localStorage.setItem('resumeData', JSON.stringify(formData));
      const res = await fetch('http://localhost:5000/api/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
      const data = await res.json();
      localStorage.setItem('resumeId', data.id);
        alert('✅ Resume saved successfully!');
      }
    } catch (err) {
      console.error(err);
      alert('⚠️ Failed to save to backend, but saved locally');
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all data?')) {
    localStorage.removeItem('resumeData');
    setFormData({
        personal: { name: '', email: '', phone: '', linkedin: '', github: '', website: '', location: '', summary: '' },
        education: [{ school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' }],
        experience: [{ company: '', position: '', startDate: '', endDate: '', location: '', description: '' }],
        skills: [],
        projects: [{ name: '', description: '', technologies: '', link: '', startDate: '', endDate: '' }],
        certifications: [{ name: '', issuer: '', date: '', link: '' }],
        theme: 'modern'
      });
    }
  };

  const sections = [
    { id: 'personal', label: '👤 Personal Info', icon: '👤' },
    { id: 'summary', label: '📝 Summary', icon: '📝' },
    { id: 'experience', label: '💼 Experience', icon: '💼' },
    { id: 'education', label: '🎓 Education', icon: '🎓' },
    { id: 'skills', label: '🛠️ Skills', icon: '🛠️' },
    { id: 'projects', label: '🚀 Projects', icon: '🚀' },
    { id: 'certifications', label: '🏆 Certifications', icon: '🏆' }
  ];

  return (
    <div className="builder-container">
      <div className="builder-header">
        <h1>✨ Resume Builder</h1>
        <div className="header-actions">
          <button className="btn-preview" onClick={() => navigate('/resumepreview')}>
            👁️ Preview
          </button>
          <button className="btn-save" onClick={handleSave}>💾 Save</button>
          <button className="btn-clear" onClick={handleClear}>🗑️ Clear</button>
        </div>
      </div>

      <div className="builder-content">
        <div className="sidebar">
          {sections.map(section => (
            <button
              key={section.id}
              className={`sidebar-btn ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="icon">{section.icon}</span>
              <span className="label">{section.label}</span>
            </button>
          ))}
        </div>

        <div className="form-panel">
          {activeSection === 'personal' && (
            <div className="form-section">
              <h2>Personal Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input name="name" placeholder="John Doe" value={formData.personal.name} onChange={handlePersonalChange} />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" name="email" placeholder="john@example.com" value={formData.personal.email} onChange={handlePersonalChange} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" placeholder="+1 (555) 123-4567" value={formData.personal.phone} onChange={handlePersonalChange} />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input name="location" placeholder="New York, NY" value={formData.personal.location} onChange={handlePersonalChange} />
                </div>
                <div className="form-group">
                  <label>LinkedIn</label>
                  <input name="linkedin" placeholder="linkedin.com/in/johndoe" value={formData.personal.linkedin} onChange={handlePersonalChange} />
                </div>
                <div className="form-group">
                  <label>GitHub</label>
                  <input name="github" placeholder="github.com/johndoe" value={formData.personal.github} onChange={handlePersonalChange} />
                </div>
                <div className="form-group full-width">
                  <label>Website/Portfolio</label>
                  <input name="website" placeholder="johndoe.com" value={formData.personal.website} onChange={handlePersonalChange} />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'summary' && (
            <div className="form-section">
              <h2>Professional Summary</h2>
              <div className="form-group">
                <label>Summary</label>
                <textarea
                  name="summary"
                  placeholder="Write a brief professional summary highlighting your key strengths and career objectives..."
                  value={formData.personal.summary}
                  onChange={handlePersonalChange}
                  rows="6"
                />
              </div>
            </div>
          )}

          {activeSection === 'experience' && (
            <div className="form-section">
              <h2>Work Experience</h2>
              {formData.experience.map((exp, index) => (
                <div key={index} className="array-item">
                  <div className="array-item-header">
                    <h3>Experience #{index + 1}</h3>
                    {formData.experience.length > 1 && (
                      <button className="btn-remove" onClick={() => removeArrayItem('experience', index)}>🗑️ Remove</button>
                    )}
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Job Title *</label>
                      <input value={exp.position} onChange={(e) => handleArrayChange('experience', index, 'position', e.target.value)} placeholder="Software Engineer" />
                    </div>
                    <div className="form-group">
                      <label>Company *</label>
                      <input value={exp.company} onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} placeholder="Tech Corp" />
                    </div>
                    <div className="form-group">
                      <label>Start Date</label>
                      <input type="month" value={exp.startDate} onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input type="month" value={exp.endDate} onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)} placeholder="Present" />
                    </div>
                    <div className="form-group full-width">
                      <label>Location</label>
                      <input value={exp.location} onChange={(e) => handleArrayChange('experience', index, 'location', e.target.value)} placeholder="San Francisco, CA" />
                    </div>
                    <div className="form-group full-width">
                      <label>Description</label>
                      <textarea value={exp.description} onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} placeholder="Describe your responsibilities and achievements..." rows="4" />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn-add" onClick={() => addArrayItem('experience')}>➕ Add Experience</button>
            </div>
          )}

          {activeSection === 'education' && (
            <div className="form-section">
              <h2>Education</h2>
              {formData.education.map((edu, index) => (
                <div key={index} className="array-item">
                  <div className="array-item-header">
                    <h3>Education #{index + 1}</h3>
                    {formData.education.length > 1 && (
                      <button className="btn-remove" onClick={() => removeArrayItem('education', index)}>🗑️ Remove</button>
                    )}
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>School/University *</label>
                      <input value={edu.school} onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)} placeholder="MIT" />
                    </div>
                    <div className="form-group">
                      <label>Degree *</label>
                      <input value={edu.degree} onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} placeholder="Bachelor's" />
                    </div>
                    <div className="form-group">
                      <label>Field of Study</label>
                      <input value={edu.field} onChange={(e) => handleArrayChange('education', index, 'field', e.target.value)} placeholder="Computer Science" />
                    </div>
                    <div className="form-group">
                      <label>GPA</label>
                      <input value={edu.gpa} onChange={(e) => handleArrayChange('education', index, 'gpa', e.target.value)} placeholder="3.8" />
                    </div>
                    <div className="form-group">
                      <label>Start Date</label>
                      <input type="month" value={edu.startDate} onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input type="month" value={edu.endDate} onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)} />
                    </div>
                    <div className="form-group full-width">
                      <label>Description</label>
                      <textarea value={edu.description} onChange={(e) => handleArrayChange('education', index, 'description', e.target.value)} placeholder="Relevant coursework, honors, activities..." rows="3" />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn-add" onClick={() => addArrayItem('education')}>➕ Add Education</button>
            </div>
          )}

          {activeSection === 'skills' && (
            <div className="form-section">
              <h2>Skills</h2>
              <div className="form-group">
                <label>Add Skills (Press Enter to add)</label>
                <input type="text" onKeyPress={handleSkillAdd} placeholder="e.g., JavaScript, React, Node.js" />
                <small>Type a skill and press Enter to add it</small>
              </div>
              <div className="skills-container">
                {formData.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                    <button className="skill-remove" onClick={() => removeSkill(index)}>×</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'projects' && (
            <div className="form-section">
              <h2>Projects</h2>
              {formData.projects.map((proj, index) => (
                <div key={index} className="array-item">
                  <div className="array-item-header">
                    <h3>Project #{index + 1}</h3>
                    {formData.projects.length > 1 && (
                      <button className="btn-remove" onClick={() => removeArrayItem('projects', index)}>🗑️ Remove</button>
                    )}
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Project Name *</label>
                      <input value={proj.name} onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)} placeholder="E-Commerce Platform" />
                    </div>
                    <div className="form-group">
                      <label>Technologies</label>
                      <input value={proj.technologies} onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value)} placeholder="React, Node.js, MongoDB" />
                    </div>
                    <div className="form-group full-width">
                      <label>Description</label>
                      <textarea value={proj.description} onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)} placeholder="Describe the project, your role, and key achievements..." rows="4" />
                    </div>
                    <div className="form-group">
                      <label>Link</label>
                      <input value={proj.link} onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)} placeholder="github.com/user/project" />
                    </div>
                    <div className="form-group">
                      <label>Start Date</label>
                      <input type="month" value={proj.startDate} onChange={(e) => handleArrayChange('projects', index, 'startDate', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>End Date</label>
                      <input type="month" value={proj.endDate} onChange={(e) => handleArrayChange('projects', index, 'endDate', e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn-add" onClick={() => addArrayItem('projects')}>➕ Add Project</button>
            </div>
          )}

          {activeSection === 'certifications' && (
            <div className="form-section">
              <h2>Certifications</h2>
              {formData.certifications.map((cert, index) => (
                <div key={index} className="array-item">
                  <div className="array-item-header">
                    <h3>Certification #{index + 1}</h3>
                    {formData.certifications.length > 1 && (
                      <button className="btn-remove" onClick={() => removeArrayItem('certifications', index)}>🗑️ Remove</button>
                    )}
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Certification Name *</label>
                      <input value={cert.name} onChange={(e) => handleArrayChange('certifications', index, 'name', e.target.value)} placeholder="AWS Certified Solutions Architect" />
                    </div>
                    <div className="form-group">
                      <label>Issuing Organization</label>
                      <input value={cert.issuer} onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)} placeholder="Amazon Web Services" />
                    </div>
                    <div className="form-group">
                      <label>Date</label>
                      <input type="month" value={cert.date} onChange={(e) => handleArrayChange('certifications', index, 'date', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Credential Link</label>
                      <input value={cert.link} onChange={(e) => handleArrayChange('certifications', index, 'link', e.target.value)} placeholder="credential.net/verify/..." />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn-add" onClick={() => addArrayItem('certifications')}>➕ Add Certification</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Builder;