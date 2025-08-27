import React, { useMemo } from 'react';
import './App.css';

/**
 * PUBLIC_INTERFACE
 * App - Main portfolio application for Rohit Kumar
 * Renders a modern, responsive single-page portfolio with sections:
 * Header, Hero, About/Skills, Projects, Experience Timeline, Contact, and Footer.
 * Uses a light theme and the provided color palette:
 * primary (#1976d2), secondary (#424242), accent (#ffb300)
 */
function App() {
  const year = new Date().getFullYear();

  const skills = useMemo(
    () => ({
      languages: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'HTML5', 'CSS3/Sass'],
      frameworks: ['React', 'Node.js', 'Express', 'Next.js', 'REST APIs'],
      tools: ['Git & GitHub', 'Webpack/Vite', 'Jest/RTL', 'CI/CD', 'Docker (basic)'],
      databases: ['PostgreSQL', 'MongoDB', 'SQLite'],
      cloud: ['Vercel', 'Netlify', 'AWS (basic)'],
    }),
    []
  );

  const projects = useMemo(
    () => [
      {
        title: 'Interactive Data Dashboard',
        description:
          'A responsive analytics dashboard with custom charts, filters, and export options. Built with React and D3, featuring lazy-loaded modules and accessible components.',
        tech: ['React', 'D3', 'TypeScript'],
        link: '#',
        repo: '#',
      },
      {
        title: 'Personal Knowledge Base',
        description:
          'Markdown-first note-taking app with full-text search, tagging, and offline support. Uses service workers and local persistence.',
        tech: ['React', 'IndexedDB', 'Service Worker'],
        link: '#',
        repo: '#',
      },
      {
        title: 'Portfolio Generator',
        description:
          'CLI and template system to generate responsive portfolio sites. Includes theme switcher, image optimization tasks, and automated CI deploy.',
        tech: ['Node', 'CLI', 'CI/CD'],
        link: '#',
        repo: '#',
      },
    ],
    []
  );

  const experience = useMemo(
    () => [
      {
        role: 'Frontend Developer',
        company: 'Acme Corp',
        period: '2023 — Present',
        bullets: [
          'Built and maintained component library with focus on accessibility and performance.',
          'Reduced bundle size by 35% via code splitting and dependency pruning.',
          'Led migration from CRA to Vite, improving local DX and build times by 60%.',
        ],
      },
      {
        role: 'Software Engineer',
        company: 'Tech Studio',
        period: '2021 — 2023',
        bullets: [
          'Developed responsive web interfaces for SaaS analytics products.',
          'Integrated REST APIs and implemented caching strategies to reduce latency.',
          'Collaborated with designers to create pixel-perfect, modern UIs.',
        ],
      },
      {
        role: 'Intern',
        company: 'Startup Lab',
        period: '2020 — 2021',
        bullets: [
          'Assisted with frontend prototypes and built internal tooling.',
          'Wrote unit tests and improved coverage across core modules.',
        ],
      },
    ],
    []
  );

  return (
    <div className="rk-app">
      <Header />
      <main>
        <Hero />
        <About skills={skills} />
        <Projects projects={projects} />
        <Experience items={experience} />
        <Contact />
      </main>
      <Footer year={year} />
    </div>
  );
}

// PUBLIC_INTERFACE
function Header() {
  /** Header with logo/name and smooth-scrolling navigation */
  return (
    <header className="rk-header">
      <a href="#top" className="rk-logo" aria-label="Rohit Kumar Home">
        <span className="rk-logo-badge">RK</span>
        <span className="rk-logo-text">Rohit Kumar</span>
      </a>
      <nav className="rk-nav" aria-label="Primary">
        <a href="#about" className="rk-nav-link">About</a>
        <a href="#projects" className="rk-nav-link">Projects</a>
        <a href="#experience" className="rk-nav-link">Experience</a>
        <a href="#contact" className="rk-nav-link rk-nav-cta">Contact</a>
        <a
          href="/resume.pdf"
          className="rk-nav-link rk-nav-download"
          download
          aria-label="Download resume"
          title="Download resume"
        >
          Resume ⤓
        </a>
      </nav>
    </header>
  );
}

// PUBLIC_INTERFACE
function Hero() {
  /** Hero intro section with a strong headline and call to action */
  return (
    <section id="top" className="rk-hero" aria-label="Introduction">
      <div className="rk-container">
        <div className="rk-hero-grid">
          <div className="rk-hero-content">
            <p className="rk-eyebrow">Hello, I’m</p>
            <h1 className="rk-hero-title">
              Rohit Kumar
            </h1>
            <p className="rk-hero-subtitle">
              Frontend Developer crafting modern, accessible, and performant web experiences.
            </p>
            <div className="rk-hero-actions">
              <a href="#projects" className="rk-btn rk-btn-primary">View Projects</a>
              <a href="#contact" className="rk-btn rk-btn-secondary">Get in Touch</a>
            </div>
          </div>
          <div className="rk-hero-visual" aria-hidden="true">
            <div className="rk-avatar">
              <span className="rk-avatar-initials">RK</span>
            </div>
            <div className="rk-hero-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

// PUBLIC_INTERFACE
function About({ skills }) {
  /** About and skills grid */
  return (
    <section id="about" className="rk-section">
      <div className="rk-container">
        <header className="rk-section-header">
          <h2>About & Skills</h2>
          <p className="rk-section-subtitle">
            Focused on building delightful, robust user interfaces with clean architecture.
          </p>
        </header>

        <div className="rk-about-grid">
          <div className="rk-card rk-card-raise">
            <h3>About Me</h3>
            <p>
              I’m a frontend developer with a passion for accessible design systems,
              performance, and thoughtful UX. I enjoy turning complex problems into delightful, simple interfaces.
            </p>
            <p>
              When I’m not coding, I explore design trends, read about product thinking, and tinker with
              new tools to streamline developer experience.
            </p>
          </div>

          <div className="rk-card rk-card-raise">
            <h3>Skills</h3>
            <SkillList title="Languages" items={skills.languages} />
            <SkillList title="Frameworks" items={skills.frameworks} />
            <SkillList title="Tools" items={skills.tools} />
            <SkillList title="Databases" items={skills.databases} />
            <SkillList title="Cloud" items={skills.cloud} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillList({ title, items }) {
  return (
    <div className="rk-skill-list">
      <h4>{title}</h4>
      <ul className="rk-tags">
        {items.map((it) => (
          <li key={it} className="rk-tag">{it}</li>
        ))}
      </ul>
    </div>
  );
}

// PUBLIC_INTERFACE
function Projects({ projects }) {
  /** Projects showcase grid */
  return (
    <section id="projects" className="rk-section rk-section-alt">
      <div className="rk-container">
        <header className="rk-section-header">
          <h2>Selected Projects</h2>
          <p className="rk-section-subtitle">
            A snapshot of work highlighting modern UI, performance, and DX.
          </p>
        </header>

        <div className="rk-grid">
          {projects.map((p, idx) => (
            <article key={idx} className="rk-card rk-card-hover">
              <div className="rk-card-media" aria-hidden="true">
                <div className="rk-card-placeholder">Project Preview</div>
              </div>
              <div className="rk-card-body">
                <h3 className="rk-card-title">{p.title}</h3>
                <p className="rk-card-desc">{p.description}</p>
                <ul className="rk-tags rk-tags-compact">
                  {p.tech.map((t) => (
                    <li key={t} className="rk-tag">{t}</li>
                  ))}
                </ul>
              </div>
              <div className="rk-card-actions">
                <a className="rk-link" href={p.link} target="_blank" rel="noreferrer">Live</a>
                <a className="rk-link" href={p.repo} target="_blank" rel="noreferrer">Code</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// PUBLIC_INTERFACE
function Experience({ items }) {
  /** Work experience vertical timeline */
  return (
    <section id="experience" className="rk-section">
      <div className="rk-container">
        <header className="rk-section-header">
          <h2>Experience</h2>
          <p className="rk-section-subtitle">
            Roles and responsibilities from recent years.
          </p>
        </header>

        <ol className="rk-timeline" aria-label="Work experience timeline">
          {items.map((exp, idx) => (
            <li key={idx} className="rk-timeline-item">
              <div className="rk-timeline-marker" aria-hidden="true" />
              <div className="rk-timeline-card rk-card rk-card-raise">
                <div className="rk-timeline-meta">
                  <span className="rk-pill">{exp.period}</span>
                </div>
                <h3 className="rk-timeline-title">{exp.role}</h3>
                <p className="rk-timeline-subtitle">{exp.company}</p>
                <ul className="rk-list">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// PUBLIC_INTERFACE
function Contact() {
  /** Contact section with accessible form (no backend: form submission prevented) */
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! This demo form does not submit to a server.');
  };

  return (
    <section id="contact" className="rk-section rk-section-alt">
      <div className="rk-container">
        <header className="rk-section-header">
          <h2>Contact</h2>
          <p className="rk-section-subtitle">
            Have a project or a question? Let’s talk.
          </p>
        </header>

        <form className="rk-form" onSubmit={handleSubmit}>
          <div className="rk-form-row">
            <div className="rk-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="rk-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="rk-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="How can I help?" required />
          </div>
          <div className="rk-form-actions">
            <button type="submit" className="rk-btn rk-btn-primary">Send Message</button>
            <a href="mailto:rohit.kumar@example.com" className="rk-btn rk-btn-secondary">Email Directly</a>
          </div>
        </form>
      </div>
    </section>
  );
}

// PUBLIC_INTERFACE
function Footer({ year }) {
  /** Footer with social links and small print */
  return (
    <footer className="rk-footer">
      <div className="rk-container rk-footer-grid">
        <div className="rk-footer-brand">
          <span className="rk-logo-badge">RK</span>
          <span className="rk-logo-text">Rohit Kumar</span>
        </div>
        <nav className="rk-footer-links" aria-label="Social media">
          <a className="rk-link" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
          <a className="rk-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a className="rk-link" href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">Twitter</a>
        </nav>
        <div className="rk-footer-copy">
          <small>© {year} Rohit Kumar. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default App;
