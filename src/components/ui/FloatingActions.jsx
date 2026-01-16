import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FloatingActions() {
    const { t } = useTranslation();
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openWhatsApp = () => {
        // Replace with actual phone number
        window.open('https://wa.me/905551234567', '_blank');
    };

    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 items-end pointer-events-none">
            {/* Scroll To Top */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        onClick={scrollToTop}
                        className="pointer-events-auto bg-white text-sage-600 p-3 rounded-full shadow-lg border border-sage-100 hover:bg-sage-50 transition-colors group"
                        title={t('floating.scroll_top')}
                    >
                        <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* WhatsApp */}
            <motion.button
                layout
                onClick={openWhatsApp}
                className="pointer-events-auto bg-[#25D366] text-white p-3.5 rounded-full shadow-xl hover:shadow-2xl hover:bg-[#20bd5a] transition-all relative group flex items-center gap-0 hover:gap-2 hover:pl-5 hover:pr-4 overflow-hidden"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
            >
                {/* Wiggle Animation Wrapper */}
                <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "easeInOut"
                    }}
                >
                    <MessageCircle size={28} fill="white" />
                </motion.div>

                {/* Text reveals on hover (Desktop only ideally, but works on mobile tap too) */}
                <span className="font-bold whitespace-nowrap hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 duration-300">
                    WhatsApp
                </span>
            </motion.button>
        </div>
    );
}
