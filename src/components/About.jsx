import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';
import { CheckCircle2, Award } from 'lucide-react';
import Button from './ui/Button';
import profileImage from '../assets/dietitian_profile.png';

export default function About() {
    const { t } = useTranslation();

    // Try to get array from translation, fallback to empty array if not found
    const listItems = t('about.list', { returnObjects: true }) || [];

    return (
        <section className="py-16 md:py-24 bg-white relative overflow-hidden" id="about">
            <div className="absolute top-0 left-0 w-full md:w-1/3 h-full bg-sage-50/80 -skew-y-3 md:-skew-x-6 transform md:-translate-x-20 z-0 origin-top" />
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <img
                                src={profileImage}
                                alt="Diyetisyen Caner Dedeoğlu"
                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decorated Box */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cream-200 rounded-full blur-3xl -z-10" />
                        <div className="absolute -top-10 -left-10 w-48 h-48 bg-sage-200 rounded-full blur-3xl -z-10" />

                        {/* Stats Floater */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-sage-100 hidden md:block z-20"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-sage-100 p-3 rounded-full text-sage-600">
                                    <Award size={32} />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-sage-900">10+</p>
                                    <p className="text-sm text-gray-500 font-medium">{t('about.stats.years')}</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="text-sage-600 font-semibold tracking-wider text-sm uppercase"
                            >
                                {t('about.badge')}
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-3xl md:text-5xl font-bold mt-2 text-sage-900 leading-tight"
                            >
                                {t('about.title_line1')} <br />
                                <span className="text-sage-600">{t('about.title_highlight')}</span>
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-600 text-lg leading-relaxed"
                        >
                            <Trans i18nKey="about.description" components={{ strong: <strong /> }} />
                        </motion.p>

                        <motion.ul
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-4"
                        >
                            {Array.isArray(listItems) && listItems.map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                    <CheckCircle2 className="text-sage-500 shrink-0" size={20} />
                                    {item}
                                </li>
                            ))}
                        </motion.ul>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="pt-4"
                        >
                            <a href="#contact">
                                <Button variant="primary" size="lg">
                                    {t('about.cta')}
                                </Button>
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
