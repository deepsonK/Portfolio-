import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    href,
    className = '',
    icon,
    ...props
}) => {
    const Component = href ? motion.a : motion.button;
    const componentProps = href ? { href } : { onClick };

    return (
        <Component
            className={`btn btn-${variant} btn-${size} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            {...componentProps}
            {...props}
        >
            {icon && <span className="btn-icon">{icon}</span>}
            <span>{children}</span>
        </Component>
    );
};

export default Button;
