import React from 'react';
import { motion } from 'framer-motion';
import './SectionTitle.css';

const SectionTitle = ({ children, subtitle }) => {
    return (
        <motion.div
            className="section-title-wrapper"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <h2 className="section-title">{children}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
            <div className="section-title-line" />
        </motion.div>
    );
};

export default SectionTitle;
