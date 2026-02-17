import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { projects, categories } from '../data/projects';
import './Projects.css';

const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(project => project.category === selectedCategory);

    return (
        <div className="projects-page">
            <div className="page-header">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="page-title gradient-text">My Projects</h1>
                        <p className="page-subtitle">
                            A collection of my work showcasing web development, AI/ML, and IoT solutions
                        </p>
                    </motion.div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* Category Filter */}
                    <motion.div
                        className="filter-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="filter-header">
                            <Filter size={20} />
                            <span>Filter by category</span>
                        </div>
                        <div className="filter-buttons">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Projects Grid */}
                    <motion.div
                        className="projects-grid"
                        layout
                    >
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </motion.div>

                    {filteredProjects.length === 0 && (
                        <div className="no-projects">
                            <p>No projects found in this category.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Projects;
