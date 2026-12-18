
import "./App.css";
import { useState } from "react";
import {
  Mail, Download, ArrowUpRight,
  Code2, BriefcaseBusiness, GraduationCap, MapPin,
  ExternalLink, Menu, X, ChevronDown
} from "lucide-react";


const skills = [
  { title: "Programming", items: ["Python", "C#", "JavaScript"] },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3"] },
  { title: "Backend", items: ["ASP.NET Core", "REST APIs"] },
  { title: "Database & Tools", items: ["SQL", "Git", "GitHub"] }
];

const projects = [
  {
    number: "01",
    name: "LabVision AI",
    type: "AI-Powered ERP & Design Analysis",
    description:
      "An AI-powered laboratory furniture design analysis and ERP automation system. Built to analyze design files, extract furniture information, manage products and support quotation workflows.",
    tech: ["React", "Python", "FastAPI", "SQLite", "AI"],
    link: "https://github.com/kinjalaniyaliya19-AI"
  },
  {
    number: "02",
    name: "StudyBrew",
    type: "Web Application",
    description:
      "A student-focused web application designed to support learning and study management, featuring an interactive interface and predefined AI study tips.",
    tech: ["HTML", "CSS", "JavaScript", "C#", "ASP.NET Core", "SQL Server"],
    link: "https://github.com/kinjalaniyaliya19-AI"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">


        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map(([name, link]) => (
            <a key={name} href={link} onClick={closeMenu}>{name}</a>
          ))}
          <a href="#contact" className="nav-hire" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              OPEN TO INTERNSHIP & OPPORTUNITIES
            </div>

            <p className="hero-greeting">HELLO, I'M</p>
            <h1>Kinjal<span>.</span></h1>
            <h2>Computer Science Engineer</h2>

            <p className="hero-description">
              Final-year Computer Science Engineering student passionate
              about software development, AI-powered applications and
              building solutions that solve real-world problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="/Kinjal-Resume.pdf" className="secondary-btn" download>
                Download Resume <Download size={17} />
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/kinjalaniyaliya19-AI" target="_blank" rel="noreferrer">
                <Code2 /> GitHub
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <BriefcaseBusiness /> LinkedIn
              </a>
              <a href="mailto:kinjaldalsukh@gmail.com">
                <Mail /> Email
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">
              <div className="circle-inner">
                <Code2 size={90} strokeWidth={1.2} />
                <span>BUILD · LEARN · INNOVATE</span>
              </div>
            </div>
            <div className="floating-card card-one">
              <Code2 size={20} /> <span>Developer</span>
            </div>
            <div className="floating-card card-two">
              <span className="mini-dot"></span> <span>Problem Solver</span>
            </div>
            <div className="hero-index">01 / PORTFOLIO</div>
          </div>

          <a href="#about" className="scroll-down">
            SCROLL TO EXPLORE <ChevronDown size={16} />
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="eyebrow">01 — ABOUT ME</span>
            <h2>A little about <span>myself.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I am a final-year B.Tech Computer Science Engineering
                student who enjoys turning ideas into practical software
                solutions.
              </p>
              <p>
                My experience includes working on software development
                projects and gaining industry exposure through internships.
                I am continuously improving my technical skills and exploring
                AI and modern application development.
              </p>
              <p>
                I believe in learning by building, solving problems and
                creating technology that makes a meaningful difference.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-card">
                <GraduationCap />
                <div>
                  <span>EDUCATION</span>
                  <strong>B.Tech — Computer Science</strong>
                  <small>Indrashil University · 2023–2027</small>
                </div>
              </div>
              <div className="detail-card">
                <Code2 />
                <div>
                  <span>ACADEMIC PERFORMANCE</span>
                  <strong>9.47 CPI</strong>
                  <small>Up to Semester 6</small>
                </div>
              </div>
              <div className="detail-card">
                <MapPin />
                <div>
                  <span>LOCATION</span>
                  <strong>Gujarat, India</strong>
                  <small>Open to opportunities</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="eyebrow">02 — MY EXPERTISE</span>
            <h2>Technologies I <span>work with.</span></h2>
            <p>Tools and technologies I have worked with through projects and learning.</p>
          </div>

          <div className="skills-grid">
            {skills.map((group, index) => (
              <div className="skill-card" key={group.title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <span className="eyebrow">03 — EXPERIENCE</span>
            <h2>Where I've <span>learned.</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <span className="timeline-label">INTERNSHIP</span>
                <h3>Space Applications Centre (SAC), ISRO</h3>
                <p className="timeline-role">AI/Software Development Intern</p>
                <p>
                  Worked on the project titled
                  <strong> "Design and Development of an AI-Driven Centralized Log Management System for IT Infrastructure".</strong>
                  Gained exposure to practical software development and
                  technology-driven problem solving.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <span className="timeline-label">INTERNSHIP</span>
                <h3>Sky Productivity</h3>
                <p className="timeline-role">.NET Developer Intern</p>
                <p>
                  Completed industrial training at Sky Productivity Pvt. Ltd. in the .NET Development domain, contributing to a company live project from the analysis phase and gaining practical industry experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">04 — SELECTED WORK</span>
            <h2>Things I've <span>built.</span></h2>
            <p>A selection of academic and practical development projects.</p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label="View GitHub">
                    <ArrowUpRight />
                  </a>
                </div>
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-tags">
                  {project.tech.map(tech => <span key={tech}>{tech}</span>)}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                  View on GitHub <ExternalLink size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section">
          <div className="section-heading">
            <span className="eyebrow">05 — EDUCATION</span>
            <h2>My academic <span>journey.</span></h2>
          </div>
          <div className="education-card">
            <GraduationCap size={32} />
            <div>
              <span>2023 — 2027</span>
              <h3>Bachelor of Technology</h3>
              <p>Computer Science & Engineering</p>
              <p>Indrashil University, Gujarat</p>
            </div>
            <strong className="education-score">9.47 CPI*</strong>
          </div>
          <p className="education-note">*Academic CPI up to Semester 6.</p>
        </section>

        <section className="section contact-section" id="contact">
          <span className="eyebrow">06 — GET IN TOUCH</span>
          <h2>Let's build something <span>great.</span></h2>
          <p>
            I am looking forward to internship and entry-level opportunities
            where I can learn, contribute and grow as a developer.
          </p>
          <a href="mailto:kinjaldalsukh@gmail.com" className="primary-btn contact-btn">
            Get in Touch <Mail size={18} />
          </a>
          <div className="contact-socials">
            <a href="https://github.com/kinjalaniyaliya19-AI" target="_blank" rel="noreferrer"><Code2 /> GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><BriefcaseBusiness /> LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">K<span>.</span></a>
        <p>Designed & developed by Kinjal © {new Date().getFullYear()}</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
