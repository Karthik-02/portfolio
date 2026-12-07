// src/components/AboutHtml.jsx
import React from 'react';
import '../styles/about.css';

const skills = [
  { name: 'Python', dot: '#38bdf8' },
  { name: 'JavaScript', dot: '#fbbf24' },
  { name: 'Go', dot: '#00add8' },
  { name: 'SQL', dot: '#38bdf8' },
  { name: 'Node.js', dot: '#4ade80' },
  { name: 'Express.js', dot: '#4ade80' },
  { name: 'FastAPI', dot: '#4ade80' },
  { name: 'REST APIs', dot: '#a78bfa' },
  { name: 'React', dot: '#38bdf8' },
  { name: 'React Native (basic)', dot: '#38bdf8' },
  { name: 'PostgreSQL', dot: '#38bdf8' },
  { name: 'Qdrant', dot: '#fbbf24' },
  { name: 'RAG', dot: '#f472b6' },
  { name: 'Hybrid Search', dot: '#f472b6' },
  { name: 'RRF', dot: '#f472b6' },
  { name: 'OpenAI API', dot: '#4ade80' },
  { name: 'Codex CLI', dot: '#a78bfa' },
  { name: 'Antigravity CLI', dot: '#a78bfa' },
];

const education = [
  {
    year: '2020 – 2025',
    institution: 'Coimbatore Institute of Technology',
    degree: 'M.Sc. Software Systems',
    location: 'Coimbatore, Tamil Nadu',
    grade: 'CGPA 8.72',
  },
  {
    year: '2019 – 2020',
    institution: 'Bharath Vidhya Bhavan',
    degree: 'Higher Secondary (XII)',
    location: 'Palani, Tamil Nadu',
    grade: '84.5%',
  },
];

const AboutHtml = () => {
  return (
    <div className="about-container">
      {/* About */}
      <section>
        <div className="about-section-header">
          <h2>About Me</h2>
          <span className="about-tag">about.html</span>
        </div>
        <div className="about-bio">
          <p>
            👋 Software Engineer with nearly 2 years of experience building backend systems, AI-powered applications,
            and scalable software solutions. Master&apos;s graduate in Software Systems from{' '}
            <strong>Coimbatore Institute of Technology</strong>.
          </p>
          <p>
            💻 My work primarily revolves around building backend services and application features using{' '}
            <strong>Python, FastAPI, Node.js, Express.js, and PostgreSQL</strong>. I&apos;ve also contributed to
            AI-powered applications using <strong>Qdrant</strong> and <strong>OpenAI APIs</strong>, working on RAG
            workflows, hybrid search, document ingestion, and vector retrieval.
          </p>
          <p>
            🚀 Throughout my professional experience, I&apos;ve had the opportunity to contribute across different
            areas of software engineering:
          </p>
          <ul className="about-highlights">
            <li>
              🔹 <strong>Backend Engineering:</strong> API development, application logic, data handling, and
              third-party integrations.
            </li>
            <li>
              🔹 <strong>AI &amp; LLM Applications:</strong> Document ingestion pipelines, RAG workflows, hybrid
              retrieval, vector databases, and LLM integrations.
            </li>
            <li>
              🔹 <strong>Frontend &amp; Application Development:</strong> React Native application improvements, bug
              fixes, administrative panel updates, and application features.
            </li>
            <li>
              🔹 <strong>Cloud &amp; Access Management:</strong> Contributions to an internal Go-based platform for
              permission-based AWS resource access and inbound rules management.
            </li>
          </ul>
          <p>
            ⚙️ I enjoy understanding how systems work, solving engineering problems, and building reliable software. My
            interests lie in backend engineering, system architecture, and the evolving intersection of software
            engineering and AI.
          </p>
          <p>
            🌏 I&apos;m eager and excited to explore opportunities across tech hubs such as{' '}
            <strong>Hyderabad, Bengaluru, Pune, Kerala</strong> and anywhere around the world, where I can contribute
            to innovative projects, collaborate with talented engineering teams, and continue growing as a software
            engineer.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section>
        <div className="about-section-header">
          <h2>Skills</h2>
          <span className="about-tag">tech stack</span>
        </div>
        <div className="skills-grid">
          {skills.map(s => (
            <span className="skill-chip" key={s.name}>
              <span className="chip-dot" style={{ background: s.dot }} />
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="about-section-header">
          <h2>Education</h2>
          <span className="about-tag">academic</span>
        </div>
        <div className="education-cards">
          {education.map(e => (
            <div className="edu-card" key={e.institution}>
              <div className="edu-year">{e.year}</div>
              <div className="edu-details">
                <div className="edu-institution">{e.institution}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-location">📍 {e.location}</div>
                <span className="edu-grade">{e.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutHtml;
