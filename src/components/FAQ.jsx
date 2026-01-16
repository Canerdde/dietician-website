import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import clsx from 'clsx';

export default function FAQ() {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState(0); // İlk soru açık gelsin

    const questions = ['online', 'bloodwork', 'foods', 'payment'];

    return (
        <section className="py-24 bg-gradient-to-b from-white to-sage-50/50 relative overflow-hidden" id="faq">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage-50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cream-50 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sage-600 font-bold tracking-wider text-sm uppercase bg-sage-50 px-4 py-1 rounded-full border border-sage-100"
                    >
                        {t('faq.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-4 text-sage-900 leading-tight"
                    >
                        {t('faq.title')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mt-6 text-lg leading-relaxed"
                    >
                        {t('faq.description')}
                    </motion.p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {questions.map((key, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={clsx(
                                    "border rounded-2xl overflow-hidden transition-all duration-300",
                                    isOpen ? "border-sage-200 bg-sage-50/30 shadow-sm" : "border-gray-100 bg-white hover:border-sage-100"
                                )}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={clsx(
                                            "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                                            isOpen ? "bg-sage-100 text-sage-600" : "bg-gray-50 text-gray-400"
                                        )}>
                                            <HelpCircle size={18} />
                                        </div>
                                        <span className={clsx("font-bold text-lg", isOpen ? "text-sage-900" : "text-gray-700")}>
                                            {t(`faq.items.${key}.question`)}
                                        </span>
                                    </div>
                                    <span className={clsx("transition-transform duration-300 text-sage-500", isOpen && "rotate-180")}>
                                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                    </span>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 pl-[4.5rem] text-gray-600 leading-relaxed">
                                                {t(`faq.items.${key}.answer`)}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
