import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, description, center = false }) {
  return (
    <motion.div
      className={`section-heading${center ? ' center' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </span>
      )}
      <h2>
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}
