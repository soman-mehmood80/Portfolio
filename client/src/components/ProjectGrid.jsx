import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers3 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const categories = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'Generative AI' },
];

export default function ProjectGrid({ projects = [], onOpen }) {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="section work-section" id="work">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="A few things"
          highlight="I’ve built"
          description="A selection of web, mobile and AI projects. Click any project for the full story."
        />

        <div className="filter-row">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`filter-chip ${filter === category.id ? 'active' : ''}`}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
          <span className="project-count">{String(visible.length).padStart(2, '0')} projects</span>
        </div>

        <div className="project-grid">
          {visible.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id || project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="project-image" onClick={() => onOpen?.(project)} aria-label={`View ${project.title}`}>
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" />
                ) : (
                  <span className="project-image-fallback"><Layers3 size={34} /></span>
                )}
                <span className="project-view">View project <ArrowUpRight size={16} /></span>
              </button>

              <div className="project-body">
                <div className="project-meta">
                  <span className={`project-badge ${project.category}`}>{project.category === 'ai' ? 'Generative AI' : project.category}</span>
                  {project.featured && <span className="project-featured">Featured</span>}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {(project.tech || []).length > 0 && (
                  <div className="tech-list">{project.tech.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
                )}
                <div className="project-links">
                  <button className="text-link" onClick={() => onOpen?.(project)}>View details <ArrowUpRight size={15} /></button>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Live demo"><ArrowUpRight size={17} /></a>}
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label="Source code"><Github size={17} /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {visible.length === 0 && <p className="empty-state">No projects in this category yet.</p>}
      </div>
    </section>
  );
}
