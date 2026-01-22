import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const projects = [
    {
      id: 1,
      title: 'Luno Chatbot App',
      icon: '🤖',
      description: 'Modern AI-powered chatbot mobile app built with Flutter and LLaMA API. Features real-time message streaming, clean responsive UI, and chat history support.',
      tags: ['Flutter', 'Dart', 'LLaMA', 'Dio'],
      link: 'https://github.com/birolshn/Luno-Chatbot-App'
    },
    {
      id: 2,
      title: 'LLM Fine-Tuning Project',
      icon: '🧠',
      description: 'Fine-tuning project that converts text prompts to Python code. Uses GPT-2 model with dataset from Hugging Face.',
      tags: ['Python', 'GPT-2', 'Hugging Face', 'NLP'],
      link: 'https://github.com/birolshn/LLM-Fine-Tuning-Project'
    },
    {
      id: 3,
      title: 'GitHub CI/CD Pipeline',
      icon: '⚙️',
      description: 'Automated CI/CD pipeline with GitHub Actions. Builds JAR files, creates Docker images, and deploys to cloud with DockerHub integration.',
      tags: ['GitHub Actions', 'Docker', 'CI/CD', 'DevOps'],
      link: 'https://github.com/birolshn/devops-3-docker'
    },
    {
      id: 4,
      title: 'ChatGPT2-Prototype',
      icon: '💬',
      description: 'Trained LLM example like ChatGPT2 using Hugging Face Turkish Wikipedia dataset.',
      tags: ['Python', 'Hugging Face', 'LLM', 'NLP'],
      link: 'https://github.com/birolshn/ChatGPT2-Prototype'
    },
  ]

  const skills = [
    {
      category: 'Artificial Intelligence',
      icon: '🤖',
      items: ['Python', 'TensorFlow', 'Keras', 'PyTorch', 'OpenAI API', 'Scikit-learn']
    },
    {
      category: 'Mobile Development',
      icon: '📱',
      items: ['Flutter', 'React Native', 'Dart', 'Javascript', 'Firebase']
    },
    {
      category: 'Backend & Tools',
      icon: '⚙️',
      items: ['FastAPI', 'PostgreSQL', 'Docker', 'Git', 'AWS', 'Azure']
    }
  ]

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo">
            <img src={logo} alt="BS Logo" className="logo-image" />
            <span className="logo-text">Birol Sahin</span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span>Birol</span> 👋
          </h1>
          <p className="hero-subtitle">
            Software Engineer
            <span className="highlight">🤖 Artificial Intelligence</span>
            <span className="highlight">📱 Mobile Apps</span>
          </p>
          <p className="hero-description">
            I'm a software engineer specialized in AI and mobile technologies.
            I love building user-focused, innovative solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              🚀 View My Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              📬 Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              🎯 I'm a passionate software engineer focused on AI and mobile app development.
              I create smart and user-friendly solutions using modern technologies.
            </p>
            <p>
              💡 I've developed projects ranging from machine learning models to mobile applications.
              I aim to apply the latest technologies and best practices in every project.
            </p>
            <p>
              🌱 I believe in continuous learning and self-improvement. I enjoy contributing
              to open source projects and being part of tech communities.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>20+</h3>
              <p>Completed Projects</p>
            </div>
            <div className="stat">
              <h3>1+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>Skills</h2>
        <div className="skills-container">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="skill-group">
              <h3>
                <span>{skillGroup.icon}</span> {skillGroup.category}
              </h3>
              <div className="skill-items">
                {skillGroup.items.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <span className="project-icon">{project.icon}</span>
                <h3>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">
                View Details →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <p className="contact-subtitle">
          Want to collaborate on new projects? Feel free to reach out!
        </p>
        <div className="contact-info">
          <a href="mailto:birolsahin037@gmail.com" className="contact-item">
            <span className="icon">📧</span>
            <span>birolsahin037@gmail.com</span>
          </a>
          <a href="tel:+905439286220" className="contact-item">
            <span className="icon">📱</span>
            <span>+90 543 928 62 20</span>
          </a>
          <a href="https://www.linkedin.com/in/birol-sahin-731548248/" target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="icon">💼</span>
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/birolshn" target="_blank" rel="noopener noreferrer" className="contact-item">
            <span className="icon">🐱</span>
            <span>GitHub</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Birol Sahin. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
