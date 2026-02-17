import React from 'react';
import { motion } from 'framer-motion';
import { Download, Briefcase, Award, Heart } from 'lucide-react';
import Button from '../components/Button';
import SkillCard from '../components/SkillCard';
import SectionTitle from '../components/SectionTitle';
import { skillCategories, experience } from '../data/skills';
import profilePhoto from '../deepson koirala.jpg';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="page-title gradient-text">About Me</h1>
                        <p className="page-subtitle">
                            Frontend developer passionate about creating innovative solutions
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Introduction */}
            <section className="section">
                <div className="container">
                    <div className="intro-section">
                        <motion.div
                            className="intro-image"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="profile-placeholder">
                                <img src={profilePhoto} alt="Deepson Koirala" className="profile-photo" />
                            </div>
                        </motion.div>

                        <motion.div
                            className="intro-content"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="intro-title">Hi, Myself Deepson Koirala</h2>
                            <p className="intro-text">
                                I'm a passionate frontend engineer specializing in building exceptional digital
                                experiences. Currently studying Computer Science while working on innovative
                                projects that combine web development, artificial intelligence, and IoT technology.
                            </p>
                            <p className="intro-text">
                                My journey in tech has been driven by curiosity and a desire to solve real-world
                                problems through code. From creating smart IoT solutions to developing AI-powered
                                applications, I love exploring new technologies and pushing the boundaries of
                                what's possible on the web.
                            </p>
                            <div className="intro-highlights">
                                <div className="highlight-item">
                                    <Briefcase className="highlight-icon" size={24} />
                                    <div>
                                        <div className="highlight-title">Experience</div>
                                        <div className="highlight-value">2+ Years</div>
                                    </div>
                                </div>
                                <div className="highlight-item">
                                    <Award className="highlight-icon" size={24} />
                                    <div>
                                        <div className="highlight-title">Projects</div>
                                        <div className="highlight-value">3+ Completed</div>
                                    </div>
                                </div>
                                <div className="highlight-item">
                                    <Heart className="highlight-icon" size={24} />
                                    <div>
                                        <div className="highlight-title">Passion</div>
                                        <div className="highlight-value">Innovation</div>
                                    </div>
                                </div>
                            </div>
                            <Button variant="primary" size="lg" icon={<Download size={20} />}>
                                Download Resume
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="section skills-section">
                <div className="container">
                    <SectionTitle subtitle="Technologies and tools I work with">
                        Skills & Expertise
                    </SectionTitle>

                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.category}
                            className="skill-category"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <h3 className="category-title">{category.category}</h3>
                            <div className="skills-grid">
                                {category.skills.map((skill, index) => (
                                    <SkillCard key={skill.name} skill={skill} index={index} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Experience Timeline */}
            <section className="section experience-section">
                <div className="container">
                    <SectionTitle subtitle="My journey in software development">
                        Experience & Education
                    </SectionTitle>

                    <div className="timeline">
                        {experience.map((item, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content">
                                    <div className="timeline-year">{item.year}</div>
                                    <h3 className="timeline-title">{item.title}</h3>
                                    <div className="timeline-company">{item.company}</div>
                                    <p className="timeline-description">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
