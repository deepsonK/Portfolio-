import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/projects';
import './Landing.css';

const Landing = () => {
    const featuredProjects = projects.slice(0, 3);

    return (
        <div className="landing">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="gradient-orb orb-1"></div>
                    <div className="gradient-orb orb-2"></div>
                    <div className="gradient-orb orb-3"></div>
                </div>

                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.div
                            className="hero-badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Sparkles size={16} />
                            <span>Available for freelance work</span>
                        </motion.div>

                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            Software Developer
                            <br />
                            <span className="gradient-text">& Creative Coder</span>
                        </motion.h1>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            Building stunning, interactive web experiences with modern technologies.
                            Specializing in React, AI integration, and innovative IoT solutions.
                        </motion.p>

                        <motion.div
                            className="hero-buttons"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Link to="/projects">
                                <Button variant="primary" size="lg" icon={<Code size={20} />}>
                                    View My Work
                                </Button>
                            </Link>
                            <Link to="/contact">
                                <Button variant="secondary" size="lg" icon={<ArrowRight size={20} />}>
                                    Get In Touch
                                </Button>
                            </Link>
                        </motion.div>

                        <motion.div
                            className="hero-stats"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="stat">
                                <div className="stat-number">3+</div>
                                <div className="stat-label">Projects Completed</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">10+</div>
                                <div className="stat-label">Technologies</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Client Satisfaction</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="scroll-indicator">
                    <motion.div
                        className="scroll-mouse"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </div>
            </section>

            {/* Featured Projects */}
            <section className="section featured-projects">
                <div className="container">
                    <SectionTitle subtitle="Check out my recent work">
                        Featured Projects
                    </SectionTitle>

                    <div className="projects-grid">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>

                    <div className="section-cta">
                        <Link to="/projects">
                            <Button variant="accent" size="lg" icon={<ArrowRight size={20} />}>
                                View All Projects
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Skills Highlight */}
            <section className="section skills-highlight">
                <div className="container">
                    <SectionTitle subtitle="Technologies I work with">
                        Tech Stack
                    </SectionTitle>

                    <div className="tech-showcase">
                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="tech-icon">⚛️</div>
                            <div className="tech-name">React</div>
                        </motion.div>

                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="tech-icon">📜</div>
                            <div className="tech-name">JavaScript</div>
                        </motion.div>

                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="tech-icon">🐍</div>
                            <div className="tech-name">Python</div>
                        </motion.div>

                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="tech-icon">🧠</div>
                            <div className="tech-name">AI/ML</div>
                        </motion.div>

                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="tech-icon">🔧</div>
                            <div className="tech-name">IoT</div>
                        </motion.div>

                        <motion.div
                            className="tech-item"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="tech-icon">🟢</div>
                            <div className="tech-name">Node.js</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <motion.div
                        className="cta-card glass"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Zap className="cta-icon" size={48} />
                        <h2 className="cta-title">Let's Build Something Amazing</h2>
                        <p className="cta-description">
                            Have a project in mind? Let's collaborate and bring your ideas to life
                            with cutting-edge technology and creative solutions.
                        </p>
                        <Link to="/contact">
                            <Button variant="primary" size="lg" icon={<ArrowRight size={20} />}>
                                Start a Conversation
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
