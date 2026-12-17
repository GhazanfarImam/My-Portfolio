import { useState, type FormEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2,
  ExternalLink, Mail, MapPin, Menu, Phone, Send, X,
} from "lucide-react";
import { CONTACT, EDUCATION, EXPERIENCE, NAV_LINKS, PERSON, PROJECTS, PUBLIC_REPOS, SKILL_CATEGORIES } from "./data";

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [formNote, setFormNote] = useState("");
  const reduceMotion = useReducedMotion();

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = String(form.get("subject") ?? "Portfolio inquiry");
    const body = [
      `From: ${form.get("name")}`,
      `Reply email: ${form.get("email")}`,
      "",
      String(form.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormNote("Your email app should open with the message ready to send. If it doesn’t, email Ghazanfar directly at " + PERSON.email + ".");
  }

  const motionProps = reduceMotion
    ? { initial: false as const, whileInView: undefined, viewport: undefined }
    : { initial: "hidden" as const, whileInView: "visible" as const, viewport: { once: true, amount: 0.16 } };

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label={`${PERSON.name}, home`}>
            <span className="brand-mark">GI<span>.</span></span>
            <span className="brand-copy"><strong>Ghazanfar Imam</strong><small>JAVA BACKEND DEVELOPER</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {NAV_LINKS.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main id="content">
        <section className="hero section-wrap" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <motion.div className="hero-copy" {...motionProps} variants={reveal}>
            <p className="eyebrow"><span className="eyebrow-line" /> JAVA BACKEND DEVELOPER · INDIA</p>
            <h1>Hi, I’m<br /><em>Ghazanfar Imam.</em></h1>
            <p className="hero-intro">I build robust backend applications, design RESTful APIs and develop microservices-based systems using Java and Spring technologies.</p>
            <div className="hero-actions">
              <a className="button button-outline" href="/S_M_Ghazanfar_Imam_Resume.pdf" download="S_M_Ghazanfar_Imam_Resume.pdf">Download resume <ArrowDown size={16} /></a>
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
              <a className="button button-text" href="#contact">Get in touch <ArrowDown size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href={PERSON.github} target="_blank" rel="noreferrer"><GithubMark /> GitHub</a>
              <a href={PERSON.linkedin} target="_blank" rel="noreferrer"><LinkedinMark /> LinkedIn</a>
              <span className="hero-location"><MapPin size={15} /> India</span>
            </div>
          </motion.div>
          <motion.div className="hero-visual" {...motionProps} variants={reveal}>
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="portrait-frame"><img src="/ghazanfar-imam-portrait.jpg" alt="Portrait of S M Ghazanfar Imam" width="378" height="495" fetchPriority="high" /></div>
            <div className="terminal-card terminal-overlay">
              <div className="terminal-top"><span className="window-dots"><i /><i /><i /></span><span>profile.java</span><Code2 size={15} /></div>
              <div className="terminal-code" aria-label="A Java developer profile code illustration">
                <p><b>01</b> <span className="code-purple">public class</span> <span className="code-gold">Developer</span> &#123;</p>
                <p><b>02</b> &nbsp;<span className="code-purple">private final</span> String focus =</p>
                <p><b>03</b> &nbsp;&nbsp;<span className="code-green">"backend engineering"</span>;</p>
                <p><b>04</b> </p>
                <p><b>05</b> &nbsp;<span className="code-purple">void</span> build() &#123;</p>
                <p><b>06</b> &nbsp;&nbsp;design<span className="code-muted">.reliableSystems();</span></p>
                <p><b>07</b> &nbsp;&nbsp;ship<span className="code-muted">.withCare();</span></p>
                <p><b>08</b> &nbsp;&#125;</p>
                <p><b>09</b> &#125;<span className="cursor" /></p>
              </div>
              <div className="terminal-bottom"><span><i className="status-dot" /> Available for opportunities</span><span>IND · 2026</span></div>
            </div>
            <div className="visual-note"><span>01</span><span>Architecture-minded<br />development</span></div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionIntro index="01" label="A little about me" title="Engineering with clarity and care." />
          <motion.div className="about-grid" {...motionProps} variants={reveal}>
            <div className="about-lead"><p>I work across the pieces that make backend applications dependable: clear APIs, reliable data handling and services that communicate with purpose.</p><p>My focus is Java and the Spring ecosystem, with an interest in how enterprise applications are structured, integrated and maintained.</p></div>
            <div className="about-aside"><div className="about-initials" aria-hidden="true">GI<span>+</span></div><p>Grounded in engineering.<br />Growing through building.</p><span className="aside-rule" /></div>
          </motion.div>
          <div className="principles">
            {["Backend application development", "RESTful API design", "Database management", "Microservices & service communication", "Distributed systems fundamentals", "Object-oriented problem solving"].map((item, i) => <div className="principle" key={item}><span>0{i + 1}</span>{item}</div>)}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionIntro index="02" label="Tools of the trade" title="A practical backend toolkit." description="Grouped by where each technology fits. No proficiency scores—just the tools I work with and continue to deepen." />
            <div className="skills-grid">
              {SKILL_CATEGORIES.map((category, i) => <motion.article className="skill-card" key={category.title} {...motionProps} variants={reveal}>
                <div className="skill-card-top"><span>0{i + 1}</span><Code2 size={17} /></div>
                <h3>{category.title}</h3>
                <div className="skill-tags">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionIntro index="03" label="Selected work" title="Systems, services & the details between." description="Project details below are based on the information in the project brief. Repository links are shown only when a matching public repository is available." />
          <div className="projects-list">
            {PROJECTS.map((project, i) => {
              const expanded = activeProject === project.id;
              return <motion.article className={`project-card ${expanded ? "expanded" : ""}`} key={project.id} {...motionProps} variants={reveal}>
                <div className="project-card-main">
                  <div className="project-number">0{i + 1}</div>
                  <div className="project-overview"><div className="project-kicker">{project.architecture}</div><h3>{project.name}</h3><p>{project.description}</p></div>
                  <div className="project-side"><span className="project-stack">{project.technologies.slice(0, 3).join(" · ")}</span><button className="details-button" aria-expanded={expanded} onClick={() => setActiveProject(expanded ? null : project.id)}>{expanded ? "Close details" : "View details"}<ChevronDown size={16} /></button></div>
                </div>
                {expanded && <div className="project-details">
                  <div><h4>What it addresses</h4><p>{project.problem}</p></div>
                  <div><h4>Architecture</h4><p>{project.architectureDescription}</p>{project.services && <div className="service-list">{project.services.map((service) => <span key={service}>{service}</span>)}</div>}</div>
                  <div><h4>Highlights</h4><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>{project.highlights && <ul>{project.highlights.map((feature) => <li key={feature}>{feature}</li>)}</ul>}</div>
                  <div><h4>Technology</h4><div className="skill-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
                  <div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer"><GithubMark /> {project.repositoryLabel ?? "Repository"} <ExternalLink size={14} /></a> : <span>Repository link not provided</span>}</div>
                </div>}
              </motion.article>;
            })}
          </div>
        </section>

        <section className="repos-section" aria-labelledby="repos-title">
          <div className="section-wrap repo-layout">
            <div><p className="eyebrow"><span className="eyebrow-line" /> PUBLIC GITHUB WORK</p><h2 id="repos-title">More code, in the open.</h2><p className="repo-note">These public repositories appear on my GitHub profile. They’re kept distinct from the project experience described above.</p><a className="button button-outline" href={PERSON.github} target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={16} /></a></div>
            <div className="repo-list">{PUBLIC_REPOS.map((repo, i) => <a className="repo-row" href={repo.url} target="_blank" rel="noreferrer" key={repo.name}><span className="repo-index">0{i + 1}</span><span><strong>{repo.name}</strong><small>{repo.description}</small></span><span className="repo-language">{repo.language}</span><ArrowUpRight size={16} /></a>)}</div>
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionIntro index="04" label="Experience" title="Growing through real systems." description="Project and training details below are taken from the newest resume copy found in Downloads. They are separated from formal employment." />
          <div className="timeline-group"><h3>Freelance & project experience</h3>{EXPERIENCE.projects.map((item) => <article className="experience-row" key={item.title}><span className="experience-dot" /><div className="experience-body"><div className="experience-heading"><strong>{item.title}</strong><span>{item.role}</span></div><p>{item.summary}</p><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="skill-tags">{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div></article>)}</div>
          <div className="timeline-group training-group"><h3>Professional training</h3>{EXPERIENCE.training.map((item) => <article className="training-row" key={item.organization}><span className="training-date">{item.period}</span><div><strong>{item.title}</strong><p>{item.organization}</p></div><span className="training-state">{item.state}</span></article>)}</div>
          <div className="independent-note"><span className="eyebrow-line" /><p><strong>Independent gaming business & competitive esports · 2023–Present</strong><br />The resume describes a Pokémon GO-related online business and representation of India at the Pokémon GO World Championship.</p></div>
        </section>

        <section className="education-section" id="education">
          <div className="section-wrap">
            <SectionIntro index="05" label="Education" title="The foundation." />
            {EDUCATION.map((item) => <article className="education-card" key={item.institution}><span className="education-year">{item.graduationYear}</span><div><h3>{item.degree}</h3><p>{item.branch}</p><span>{item.institution} · CGPA {item.cgpa}</span></div><span className="education-loc">INDIA</span></article>)}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-copy"><p className="eyebrow"><span className="eyebrow-line" /> 06 · CONTACT</p><h2>Let’s build something<br /><em>that works well.</em></h2><p>For Java backend opportunities, project conversations or a good technical question, send me a note.</p>
            <div className="contact-links"><a href={`mailto:${CONTACT.email}`}><Mail size={17} /><span><small>EMAIL</small>{CONTACT.email}</span><ArrowUpRight size={15} /></a><a href={`tel:${CONTACT.phone.replaceAll(" ", "")}`}><Phone size={17} /><span><small>PHONE</small>{CONTACT.phone}</span><ArrowUpRight size={15} /></a><a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><LinkedinMark /><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight size={15} /></a></div>
          </div>
          <form className="contact-form" onSubmit={handleContact}>
            <div className="form-heading"><span>WRITE A NOTE</span><Send size={17} /></div>
            <label>Name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
            <label>Subject<input name="subject" required maxLength={140} placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" rows={4} required maxLength={3000} placeholder="A few details to get us started…" /></label>
            <button className="button button-primary form-submit" type="submit">Prepare email <ArrowRight size={16} /></button>
            <p className="form-disclosure">This opens your email app with a draft. The website doesn’t store or send your message through a server.</p>
            {formNote && <p className="form-note" role="status"><Check size={15} />{formNote}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">GI<span>.</span></span><span className="brand-copy"><strong>{PERSON.name}</strong><small>JAVA BACKEND DEVELOPER</small></span></a><p>Designed with intention. Built with React.</p><div className="footer-social"><a href={PERSON.github} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubMark /></a><a href={PERSON.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedinMark /></a><a href={`mailto:${PERSON.email}`} aria-label="Email"><Mail size={17} /></a><a href="#home" aria-label="Back to top"><ArrowUpRight size={17} /></a></div><span className="copyright">© {new Date().getFullYear()} {PERSON.name}</span></div>
      </footer>
    </>
  );
}

function SectionIntro({ index, label, title, description }: { index: string; label: string; title: string; description?: string }) {
  return <div className="section-intro"><p className="eyebrow"><span className="eyebrow-line" /> {index} · {label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}

function GithubMark({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.97 0 0 .94-.3 3.06 1.14a10.65 10.65 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.55.23 2.69.11 2.97.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.34.75 1 .75 2.01v3.12c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedinMark() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 18H5V9h3v9ZM6.5 7.77a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.38c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18h-3V9h2.88v1.23h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.6V18Z" /></svg>;
}
