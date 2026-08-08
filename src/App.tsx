import { useState } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  Cloud,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

type Experience = {
  title: string;
  company: string;
  date: string;
  location: string;
  description: string;
  bullets: string[];
  tags: string[];
};

const experiences: Experience[] = [
  {
    title: 'AWS Cloud Computing Intern',
    company: 'Soft Tech Solutions',
    date: 'Apr 2023 — Jul 2023',
    location: 'Kakinada',
    description: 'Built dependable systems for clearer communication, tracking, and operational reporting.',
    bullets: [
      'Maintained technical documentation, status reports, and issue-tracking records for team communication and visibility.',
      'Facilitated structured tracking and follow-up of project information to support accountability and timely resolution.',
      'Coordinated streamlining of information and documentation for real-time activities and reporting processes.',
    ],
    tags: ['AWS EC2', 'S3', 'RDS', 'SQL', 'Node.js', 'React'],
  },
  {
    title: 'Cyber Security Intern',
    company: 'Online',
    date: 'Sep 2022 — Nov 2022',
    location: 'Kakinada',
    description: 'Focused on accurate operational records and secure, structured information handling.',
    bullets: [
      'Managed structured records with emphasis on completeness, accuracy, and documentation quality.',
      'Maintained tracking sheets and reports to improve information management and visibility.',
      'Applied attention to detail and documentation discipline while handling structured operational records.',
      'Used MS Excel, React, Node.js, and Express in the internship environment.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MS Excel'],
  },
];

const skills = [
  { label: 'Transportation Operations', icon: BriefcaseBusiness, items: ['Inbound & outbound operations', 'Issue tracking', 'Escalation & follow-up', 'Performance metrics', 'Real-time decision making'] },
  { label: 'Data & Documentation', icon: Code2, items: ['Stakeholder communication', 'Data analysis', 'Trend identification', 'Operational reporting', 'Process improvement'] },
  { label: 'Tools & Platforms', icon: Cloud, items: ['MS Excel & MS Office', 'Git & GitHub', 'AWS EC2, S3, RDS', 'Documentation & records', 'SQL / MySQL'] },
  { label: 'Working Style', icon: ShieldCheck, items: ['Critical thinking', 'Problem solving', 'Teamwork', 'Time management', 'Adaptability'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">AM</span>
          <span>ANUSURI MANIKANTA</span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="top">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> Operations & technology</p>
            <h1>Keeping complex work <em>moving forward.</em></h1>
            <p className="hero-lede">I’m Manikanta — a BCA graduate with a practical mindset for transportation operations, data tracking, documentation, and cloud technologies.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Explore my work <ArrowUpRight size={16} /></a>
              <a className="button button-quiet" href="/ANUSURI_MANIKANTA_Amazon_Transportations_Resume_08-08-2026.pdf" download>Download résumé <Download size={16} /></a>
            </div>
            <div className="hero-contact-row">
              <a href="mailto:manikanta882398@gmail.com"><Mail size={15} /> manikanta882398@gmail.com</a>
              <span><MapPin size={15} /> Kakinada, India</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Professional profile illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-topline"><span>PROFILE / 01</span><span>2026</span></div>
              <div className="portrait-initials">AM</div>
              <div className="portrait-footer"><span>Structured thinking</span><span className="status-dot" /> <span>Always learning</span></div>
            </div>
            <div className="floating-note note-one"><Sparkles size={15} /> <span>Detail-oriented</span></div>
            <div className="floating-note note-two"><span className="status-dot" /> <span>Open to opportunities</span></div>
          </div>
          <a className="scroll-cue" href="#about">Scroll to discover <ChevronDown size={17} /></a>
        </section>

        <section className="about section section-light" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> 01 / About me</p>
            <h2>Clear systems.<br /><em>Better outcomes.</em></h2>
          </div>
          <div className="about-content">
            <p className="about-lede">I enjoy the point where people, process, and technology come together.</p>
            <p>My experience spans transportation operations, structured data management, documentation, and cloud fundamentals. I bring a calm, accountable approach to work that needs accuracy, follow-through, and clear communication.</p>
            <p>Whether I’m tracking an issue, analyzing a trend, or improving a reporting process, I look for the simplest way to make information useful and action clear.</p>
            <div className="stat-grid">
              <div><strong>2+</strong><span>Internship experiences</span></div>
              <div><strong>1</strong><span>Operations project</span></div>
              <div><strong>7.28</strong><span>BCA CGPA / 10</span></div>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading heading-wide">
            <p className="eyebrow"><span className="eyebrow-line" /> 02 / Experience</p>
            <h2>Learning by<br /><em>doing the work.</em></h2>
          </div>
          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article className="experience-card" key={experience.title}>
                <div className="experience-number">0{index + 1}</div>
                <div className="experience-main">
                  <div className="experience-meta"><span>{experience.date}</span><span>{experience.location}</span></div>
                  <h3>{experience.title}</h3>
                  <p className="company-name">{experience.company}</p>
                  <p className="experience-description">{experience.description}</p>
                  <ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  <div className="tag-row">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="project-section section section-dark" id="projects">
          <div className="section-heading heading-wide">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> 03 / Selected project</p>
            <h2>Turning information<br /><em>into insight.</em></h2>
          </div>
          <div className="project-feature">
            <div className="project-graphic"><div className="graph-label">OPERATIONS / ANALYTICS</div><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div><div className="chart-line" /><span className="chart-caption">Decision support system</span></div>
            <div className="project-copy">
              <p className="project-index">PROJECT 01 / 01</p>
              <h3>Solar Power Monitoring & Analytics System</h3>
              <p>Generated reports and analyzed data trends to support informed decision-making. Monitored quality metrics and maintained detailed documentation using Microsoft Excel and MS Office.</p>
              <p>Built a strong foundation in structured reporting, pattern recognition, and the discipline required to keep operational information trustworthy.</p>
              <a className="text-link" href="#contact">Discuss a project <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="skills section section-light" id="skills">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> 04 / Skills</p>
            <h2>Tools for<br /><em>forward motion.</em></h2>
          </div>
          <div className="skills-grid">{skills.map(({ label, icon: Icon, items }) => <article className="skill-card" key={label}><Icon size={23} strokeWidth={1.6} /><h3>{label}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
          <div className="education-row"><div><p className="eyebrow"><span className="eyebrow-line" /> Education</p><h3>Aditya Degree College</h3><p>Bachelor of Computer Applications (BCA) · 2020 — 2023</p></div><strong>CGPA<br /><span>7.28 / 10</span></strong><div><p className="eyebrow"><span className="eyebrow-line" /> Certifications</p><p>AWS Cloud Computing Internship · Microsoft Learn in Data Science · Pearson MePro Professional in English Communication Skills</p></div></div>
        </section>

        <section className="contact section section-dark" id="contact">
          <div className="contact-inner">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> 05 / Contact</p>
            <h2>Let’s make the<br /><em>next step count.</em></h2>
            <p className="contact-lede">Have an opportunity, a project, or a conversation in mind? I’d be glad to hear from you.</p>
            <a className="contact-email" href="mailto:manikanta882938@gmail.com">manikanta882938@gmail.com <ArrowUpRight size={23} /></a>
            <div className="contact-details"><a href="tel:+918688293834"><Phone size={16} /> +91 8688293834</a><span><MapPin size={16} /> Kakinada, India</span></div>
          </div>
        </section>
      </main>

      <footer className="footer"><span>© 2026 Anusuri Manikanta</span><span>Built with curiosity & care</span><div><a href="mailto:manikanta882398@gmail.com" aria-label="Email"><Mail size={17} /></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="#top" aria-label="Back to top"><ExternalLink size={17} /></a></div></footer>
    </div>
  );
}

export default App;
