import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
    const { t } = useTranslation();
    const [legalModal, setLegalModal] = useState(null); // 'privacy' or 'terms'

    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Instagram, href: '#' },
        { icon: Twitter, href: '#' },
        { icon: Linkedin, href: '#' },
        { icon: Facebook, href: '#' },
    ];

    const links = [
        { key: 'home', href: '#' },
        { key: 'services', href: '#services' },
        { key: 'about', href: '#about' },
        { key: 'blog', href: '#blog' },
    ];

    // Helper to render markdown-like content with line breaks
    const formatContent = (content) => {
        if (!content) return null;
        return content.split('\n').map((str, index) => (
            <React.Fragment key={index}>
                {str.startsWith('## ') ? (
                    <h4 className="text-lg font-bold text-sage-900 mt-4 mb-2">{str.replace('## ', '')}</h4>
                ) : (
                    <p className="mb-2">{str}</p>
                )}
            </React.Fragment>
        ));
    };


    return (
        <footer className="bg-sage-900 text-white pt-20 pb-10 pb-safe relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage-800/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage-800/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <a href="#" className="font-bold text-3xl tracking-tighter text-white inline-block">
                            Caner<span className="text-sage-300">Dedeoğlu</span>
                        </a>
                        <p className="text-sage-200 leading-relaxed text-sm">
                            {t('footer.brand_desc')}
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-sage-800/50 flex items-center justify-center text-sage-300 hover:bg-sage-700 hover:text-white transition-all duration-300 hover:scale-110"
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">{t('footer.quick_links')}</h4>
                        <ul className="space-y-4">
                            {links.map((link) => (
                                <li key={link.key}>
                                    <a href={link.href} className="text-sage-300 hover:text-white transition-colors flex items-center gap-2 group text-sm font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-sage-500 group-hover:bg-white transition-colors" />
                                        {t(`nav.${link.key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">{t('footer.contact')}</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sage-300">
                                <MapPin size={20} className="text-sage-500 shrink-0 mt-1" />
                                <span className="text-sm leading-relaxed text-sage-200">{t('footer.address')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-sage-300">
                                <Phone size={20} className="text-sage-500 shrink-0" />
                                <span className="text-sm text-sage-200">{t('footer.phone')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-sage-300">
                                <Mail size={20} className="text-sage-500 shrink-0" />
                                <span className="text-sm text-sage-200">{t('footer.email')}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter (Optional but looks good) */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">{t('footer.newsletter_title')}</h4>
                        <p className="text-sage-200 text-sm mb-4">{t('footer.newsletter_desc')}</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder={t('footer.newsletter_placeholder')}
                                className="bg-sage-800/50 border border-sage-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-sage-500 focus:outline-none focus:border-sage-500 w-full"
                            />
                            <button className="bg-sage-500 text-white p-2.5 rounded-lg hover:bg-sage-400 transition-colors">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-sage-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sage-400 text-sm">
                        &copy; {currentYear} Caner Dedeoğlu. {t('footer.copyright')}
                    </p>
                    <div className="flex gap-6 text-sm text-sage-400">
                        <button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors">{t('legal.privacy_title')}</button>
                        <button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors">{t('legal.terms_title')}</button>
                    </div>
                </div>
            </div>

            {/* Legal Modal */}
            <AnimatePresence>
                {legalModal && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setLegalModal(null)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl max-h-[80vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-sage-50/50">
                                <h3 className="text-xl font-bold text-sage-900">
                                    {legalModal === 'privacy' ? t('legal.privacy_title') : t('legal.terms_title')}
                                </h3>
                                <button
                                    onClick={() => setLegalModal(null)}
                                    className="p-2 bg-white rounded-full hover:bg-sage-100 transition-colors text-gray-500 hover:text-sage-700"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="p-8 overflow-y-auto text-gray-600 leading-relaxed">
                                {formatContent(legalModal === 'privacy' ? t('legal.privacy_content') : t('legal.terms_content'))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </footer>
    );
}
