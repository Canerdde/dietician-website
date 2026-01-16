import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const variants = {
    primary: "bg-sage-600 text-white hover:bg-sage-700 shadow-lg shadow-sage-600/20 border-transparent",
    secondary: "bg-cream-500 text-white hover:bg-cream-600 shadow-lg shadow-cream-500/20 border-transparent",
    outline: "bg-transparent border-2 border-sage-600 text-sage-700 hover:bg-sage-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 border-transparent",
};

const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-3 text-lg font-medium",
};

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    icon: Icon,
    ...props
}) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={twMerge(
                "flex items-center justify-center gap-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sage-400",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
            {Icon && <Icon size={18} className="stroke-current" />}
        </motion.button>
    );
}
