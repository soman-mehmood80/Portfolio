import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  Twitter,
  X,
} from 'lucide-react';
import api, { messageOf } from '../api.js';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ProjectGrid from '../components/ProjectGrid.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';

const roles = ['Website Developer', 'Mobile App Developer', 'MERN Stack Developer', 'Flutter & Dart Developer', 'Generative AI Builder'];
const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  mobile: 'Mobile',
  ai: 'AI & Generative',
  tools: 'Tools',
};

const services = [
  {
    Icon: Code2,
    title: 'Web Development',
    text: 'Fast, responsive websites and web apps built on the MERN stack, with details that make every interaction feel considered.',
    points: ['React & Node.js', 'REST APIs', 'Admin dashboards'],
  },
  {
    Icon: Smartphone,
    title: 'Mobile Apps',
    text: 'Cross-platform iOS and Android apps with Flutter and Dart that feel native on every device.',
    points: ['Flutter & Dart', 'Firebase', 'Material 3 UI'],
  },
  {
    Icon: Sparkles,
    title: 'Generative AI',
    text: 'AI-powered features — from chat assistants to content generation workflows that solve real problems.',
    points: ['LLM integrations', 'Prompt design', 'AI UI patterns'],
  },
];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
        {project.image && <img className="modal-image" src={project.image} alt={project.title} />}
        <div className="modal-content">
          <span className={`project-badge ${project.category}`}>{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.details && <p className="modal-details">{project.details}</p>}
          {project.features?.length > 0 && (
            <div className="modal-block">
              <h4>Key features</h4>
              <ul>
                {project.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}
              </ul>
            </div>
          )}
          {project.tech?.length > 0 && (
            <div className="modal-block">
              <h4>Tech used</h4>
              <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </div>
          )}
          <div className="modal-actions">
            {project.liveUrl && <a className="btn primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>}
            {project.repoUrl && <a className="btn ghost" href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={16} /> Source code</a>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Portfolio() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/profile'), api.get('/projects'), api.get('/skills')])
      .then(([profile, projects, skills]) => setData({ profile: profile.data, projects: projects.data, skills: skills.data }))
      .catch((err) => setError(messageOf(err)));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 3200);
    return () => clearInterval(timer);
  }, []);

  const profile = data?.profile || {};
  const projects = data?.projects || [];
  const skills = data?.skills || [];
  const groupedSkills = Object.entries(
    skills.reduce((acc, skill) => {
      (acc[skill.category] ||= []).push(skill);
      return acc;
    }, {}),
  );

  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    try {
      await api.post('/messages', form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setSending(false);
    }
  };

  if (error && !data) {
    return (
      <div className="boot-error">
        <h1>Couldn&apos;t load the portfolio</h1>
        <p>{error}</p>
        <p className="muted">Start the API with <code>npm run dev</code> and refresh.</p>
      </div>
    );
  }

  if (!data) {
    return <div className="boot-loader"><div className="loader-ring" /> Loading portfolio…</div>;
  }

  const socials = [
    { url: profile.github, Icon: Github, label: 'GitHub' },
    { url: profile.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { url: profile.twitter, Icon: Twitter, label: 'Twitter' },
    { url: profile.email && `mailto:${profile.email}`, Icon: Mail, label: 'Email' },
  ].filter((item) => item.url);

  return (
    <>
      <ScrollProgress />
      <Navbar profile={profile} />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="availability"><span className="pulse-dot" /> {profile.availability || 'Open to new projects'}</div>

              <p className="hero-hello">
                {profile.avatar && <img className="hero-avatar" src={profile.avatar} alt={profile.name} />}
                Hello, I&apos;m
              </p>

              <h1><span className="hero-name">{profile.name || 'Muhammad Soman'}</span></h1>

              <div className="role-line">
                <span>I design and build as a</span>
                <div className="role-swap">
                  <AnimatePresence mode="wait">
                    <motion.strong
                      key={roles[roleIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35 }}
                    >
                      {roles[roleIndex]}
                    </motion.strong>
                  </AnimatePresence>
                </div>
              </div>

              <p className="hero-desc">{profile.bio}</p>

              <div className="hero-buttons">
                <a className="btn primary" href="#work">View selected work <ArrowRight size={17} /></a>
                <a className="btn ghost" href={`mailto:${profile.email || 'muhammadsoman757@gmail.com'}`}><Mail size={16} /> Get in touch</a>
              </div>

              <div className="hero-socials">
                {socials.length === 0 && <a href={`mailto:${profile.email || 'muhammadsoman757@gmail.com'}`} aria-label="Email"><Mail size={18} /></a>}
                {socials.map(({ url, Icon, label }) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon size={18} /></a>
                ))}
                <a href="/admin/login" className="admin-link"><Terminal size={15} /> Admin</a>
              </div>
            </motion.div>

            <motion.div className="hero-portrait" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
              <div className="portrait-frame">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name || 'Muhammad Soman'} />
                ) : (
                  <span className="portrait-initials">{profile.name?.split(' ').map((word) => word[0]).slice(0, 2).join('') || 'MS'}</span>
                )}
              </div>
              <div className="portrait-caption">
                <span>{profile.name || 'Muhammad Soman'}</span>
                <small>{profile.headline || 'Website & Mobile App Developer'}</small>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="container about-grid">
            <motion.div className="about-copy" {...reveal}>
              <SectionHeading eyebrow="A little about me" title="Clear thinking," highlight="considered code." />
              <p>{profile.bio}</p>
              <div className="about-points">
                <div><span className="point-icon"><Code2 size={19} /></span><div><b>Full-stack web</b><small>React, Node, Express &amp; MongoDB</small></div></div>
                <div><span className="point-icon"><Smartphone size={19} /></span><div><b>Cross-platform mobile</b><small>Flutter &amp; Dart for iOS and Android</small></div></div>
                <div><span className="point-icon"><Sparkles size={19} /></span><div><b>AI-integrated products</b><small>Generative AI that solves real problems</small></div></div>
              </div>
              <a className="text-link lg" href={profile.resumeUrl || '#contact'} target={profile.resumeUrl ? '_blank' : undefined} rel="noreferrer">
                {profile.resumeUrl ? 'View resume' : 'Let’s work together'} <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.div className="about-panel" {...reveal}>
              <div className="about-panel-top">
                <span className="about-index">01 / PROFILE</span>
                <span className="about-status"><span className="pulse-dot" /> {profile.availability}</span>
              </div>
              <div className="about-avatar">
                {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : (profile.name?.split(' ').map((word) => word[0]).slice(0, 2).join('') || 'MS')}
              </div>
              <h3>{profile.name}</h3>
              <p>{profile.subtitle || profile.headline}</p>
              <div className="about-tags">
                <span>MERN Stack</span><span>Flutter</span><span>Dart</span><span>Generative AI</span>
              </div>
              <div className="about-stats">
                <div><b>{profile.stats?.projects ?? 0}</b><small>Projects</small></div>
                <div><b>{profile.stats?.technologies ?? 0}</b><small>Technologies</small></div>
                <div><b>{profile.stats?.platforms ?? 2}</b><small>Platforms</small></div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeading eyebrow="What I do" title="Services I" highlight="provide" center />
            <div className="service-grid">
              {services.map(({ Icon, title, text, points }, i) => (
                <motion.article className="service-card" key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                  <div className="service-card-top"><span className="service-number">0{i + 1}</span><Icon size={24} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul>{points.map((point) => <li key={point}><Check size={14} /> {point}</li>)}</ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionHeading eyebrow="Toolkit" title="Skills &amp;" highlight="technologies" center />
            <div className="skills-grid">
              {groupedSkills.map(([category, items], groupIndex) => (
                <motion.div className="skill-group" key={category} {...reveal} transition={{ ...reveal.transition, delay: groupIndex * 0.06 }}>
                  <h3><span className="skill-dot" /> {categoryLabels[category] || category}</h3>
                  <div className="skill-list">
                    {items.map((skill, i) => (
                      <div className="skill-item" key={skill.id || skill.name}>
                        <div className="skill-meta"><span>{skill.name}</span><b>{skill.level}%</b></div>
                        <div className="skill-track"><motion.div className="skill-fill" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.04 }} /></div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ProjectGrid projects={projects} onOpen={setSelectedProject} />

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <motion.div {...reveal}>
              <SectionHeading eyebrow="Get in touch" title="Have a project?" highlight="Let’s talk." />
              <p className="contact-copy">Tell me what you&apos;re building. I&apos;ll get back to you as soon as I can.</p>
              <div className="contact-info">
                <a href={`mailto:${profile.email || 'muhammadsoman757@gmail.com'}`}><Mail size={18} /><div><small>Email</small><span>{profile.email || 'muhammadsoman757@gmail.com'}</span></div></a>
                {profile.phone && <a href={`tel:${profile.phone}`}><Phone size={18} /><div><small>Phone</small><span>{profile.phone}</span></div></a>}
                <div><MapPin size={18} /><div><small>Location</small><span>{profile.location || 'Available for remote work'}</span></div></div>
              </div>
              <div className="contact-socials">
                {socials.map(({ url, Icon, label }) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17} /> {label}</a>
                ))}
              </div>
            </motion.div>

            <motion.div className="contact-form-wrap" {...reveal}>
              <form className="contact-form" onSubmit={submit}>
                <div className="form-row">
                  <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" /></label>
                  <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" /></label>
                </div>
                <label>Subject<input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Project enquiry" /></label>
                <label>Message<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project…" /></label>
                <button className="btn primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <Send size={16} /></button>
                <AnimatePresence>
                  {sent && <motion.div className="form-success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Check size={16} /> Message sent. Thank you!</motion.div>}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer profile={profile} />
      <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    </>
  );
}
