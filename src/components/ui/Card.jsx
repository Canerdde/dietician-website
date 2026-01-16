import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Card({ children, className, hoverEffect = true }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }) {
        if (!hoverEffect) return;
        const { left, top } = currentTarget.getBoundingClientRect();
        x.set(clientX - left);
        y.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            onMouseMove={onMouseMove}
            className={twMerge(
                "group relative overflow-hidden rounded-2xl bg-white p-8",
                "shadow-lg shadow-sage-200/50 transition-all duration-300",
                "border border-sage-100/50 hover:border-sage-300/50 hover:shadow-xl hover:shadow-sage-300/30",
                className
            )}
        >
            {/* Hover Highlight Effect */}
            {hoverEffect && (
                <motion.div
                    className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
                    style={{
                        background: useTransform(
                            [mouseX, mouseY],
                            ([newX, newY]) => `radial-gradient(600px circle at ${newX}px ${newY}px, rgba(157, 191, 157, 0.15), transparent 40%)`
                        ),
                    }}
                />
            )}

            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
}
