import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Button from './Button';
import './ProjectCard.css';

const ProjectCard = ({ project, index }) => {
    const colorClasses = {
        purple: 'card-purple',
        pink: 'card-pink',
        cyan: 'card-cyan'
    };

    return (
        <motion.div
            className={`project-card ${colorClasses[project.color]}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
        >
            <div className="project-image">
                <div className="project-image-placeholder">
                    <span className="project-emoji">
                        {project.id === 1 ? '🧊' : project.id === 2 ? '👔' : '🤟'}
                    </span>
                </div>
                <div className="project-overlay">
                    <div className="project-links">
                        <Button variant="secondary" size="sm" icon={<ExternalLink size={16} />}>
                            Demo
                        </Button>
                        <Button variant="ghost" size="sm" icon={<Github size={16} />}>
                            Code
                        </Button>
                    </div>
                </div>
            </div>

            <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="tech-badge">+{project.technologies.length - 4}</span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
