import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import Button from '../ui/Button';

const languages = [
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' }
];

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const changeLanguage = (langCode) => {
        i18n.changeLanguage(langCode);
        const lang = languages.find(l => l.code === langCode);
        document.documentElement.dir = lang?.dir || 'ltr';
        document.documentElement.lang = langCode;
        setIsLangMenuOpen(false);
    };

    const navLinks = [
        { key: 'home', href: '#' },
        { key: 'services', href: '#services' },
        { key: 'about', href: '#about' },
        { key: 'contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 py-4"
        >
            <div className="container mx-auto px-4 bg-sage-100/90 backdrop-blur-md border border-sage-200/50 shadow-sm rounded-full max-w-5xl px-8 py-3 mt-2 transition-all duration-300">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a href="#" className="font-bold text-2xl tracking-tighter text-sage-800">
                        Caner <span className="text-sage-600">Dedeoğlu</span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.key}
                                    href={link.href}
                                    className="text-gray-600 hover:text-sage-700 font-medium transition-colors text-sm uppercase tracking-wide"
                                >
                                    {t(`nav.${link.key}`)}
                                </a>
                            ))}
                        </div>

                        <div className="h-6 w-px bg-gray-200" />

                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-2 text-gray-700 hover:text-sage-700 transition-colors"
                            >
                                <Globe size={18} />
                                <span className="uppercase font-medium text-sm">{i18n.language}</span>
                                <ChevronDown size={14} className={clsx("transition-transform", isLangMenuOpen && "rotate-180")} />
                            </button>

                            <AnimatePresence>
                                {isLangMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1"
                                    >
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => changeLanguage(lang.code)}
                                                className={clsx(
                                                    "w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-sage-50 transition-colors",
                                                    i18n.language === lang.code ? "text-sage-700 font-medium bg-sage-50/50" : "text-gray-600"
                                                )}
                                            >
                                                <span className="text-lg">{lang.flag}</span>
                                                <span className="text-sm">{lang.name}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <a href="#contact">
                            <Button size="sm">
                                {t('about.cta')}
                            </Button>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-100 absolute top-full left-0 w-full shadow-xl rounded-b-3xl overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.key}
                                    href={link.href}
                                    className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t(`nav.${link.key}`)}
                                </a>
                            ))}

                            <div className="flex gap-2 py-4 overflow-x-auto">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => {
                                            changeLanguage(lang.code);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={clsx(
                                            "px-4 py-2 rounded-full border text-sm whitespace-nowrap",
                                            i18n.language === lang.code
                                                ? "bg-sage-100 border-sage-200 text-sage-800"
                                                : "bg-white border-gray-200 text-gray-600"
                                        )}
                                    >
                                        {lang.flag} {lang.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
