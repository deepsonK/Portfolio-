import React from 'react';
import { motion } from 'framer-motion';
import './SkillCard.css';

const SkillCard = ({ skill, index }) => {
    return (
        <motion.div
            className="skill-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
        >
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-info">
                <div className="skill-name">{skill.name}</div>
                <div className="skill-proficiency-bar">
                    <motion.div
                        className="skill-proficiency-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.05 + 0.2 }}
                    />
                </div>
                <div className="skill-proficiency-text">{skill.proficiency}%</div>
            </div>
        </motion.div>
    );
};

export default SkillCard;
