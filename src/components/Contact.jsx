import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Send, Calendar, CheckCircle, Clock } from 'lucide-react';
import Button from './ui/Button';

export default function Contact() {
    const { t } = useTranslation();
    const [isAppointmentMode, setIsAppointmentMode] = useState(false); // Toggle between Message and Appointment
    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            setTimeout(() => setFormStatus('idle'), 3000); // Reset after 3 seconds
        }, 1500);
    };

    const services = ['personal', 'weight', 'sports', 'corporate', 'online', 'detox'];

    return (
        <section id="contact" className="py-24 relative bg-[#f4f7f5] overflow-hidden">
            {/* Rich Background Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage-200/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-3xl -z-10" />

            {/* Dot Pattern */}
            <div className="absolute inset-0 opacity-[0.4]"
                style={{ backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)', backgroundSize: '32px 32px' }}
            />

            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sage-600 font-bold tracking-wider text-sm uppercase bg-sage-50 px-4 py-1 rounded-full border border-sage-100"
                    >
                        {t('contact_section.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-4 text-sage-900 leading-tight"
                    >
                        {t('contact_section.title')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mt-6 text-lg leading-relaxed"
                    >
                        {t('contact_section.description')}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">

                    {/* Left: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <h3 className="text-2xl font-bold text-sage-900">{t('contact_section.info_title')}</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-300 transition-all duration-300 group relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-sage-400 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                                <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center text-sage-600 shadow-inner group-hover:scale-110 group-hover:bg-sage-600 group-hover:text-white transition-all duration-300">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Adres</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">{t('footer.address')}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 bg-sage-50/50 rounded-2xl border border-sage-100 hover:border-sage-200 transition-colors group">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sage-600 shadow-sm group-hover:scale-110 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Telefon</h4>
                                    <p className="text-gray-600 text-sm">{t('footer.phone')}</p>
                                    <p className="text-xs text-sage-500 mt-1">Hafta içi: 09:00 - 18:00</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 bg-sage-50/50 rounded-2xl border border-sage-100 hover:border-sage-200 transition-colors group">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sage-600 shadow-sm group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">E-posta</h4>
                                    <p className="text-gray-600 text-sm">{t('footer.email')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.650490011961!2d29.0234567!3d40.9902641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab86e33959c11%3A0x62915852932338c!2sBa%C4%9Fdat%20Cd.%2C%20Kad%C4%B1k%C3%B6y%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1642250000000!5m2!1str!2str"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                className="grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100"
                            />
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 relative overflow-hidden"
                    >
                        {/* Form Tabs */}
                        <div className="flex bg-gray-100/50 p-1 rounded-xl mb-8 w-fit mx-auto md:mx-0">
                            <button
                                onClick={() => setIsAppointmentMode(false)}
                                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${!isAppointmentMode ? 'bg-white text-sage-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {t('contact_section.form_title')}
                            </button>
                            <button
                                onClick={() => setIsAppointmentMode(true)}
                                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${isAppointmentMode ? 'bg-sage-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {t('appointment_modal.title')}
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            {formStatus === 'success' ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center text-center py-20"
                                >
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                                        <CheckCircle size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('appointment_modal.success.title')}</h3>
                                    <p className="text-gray-600 max-w-md">{t('appointment_modal.success.desc')}</p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key={isAppointmentMode ? 'appointment' : 'contact'}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                                {t('contact_section.inputs.name')}
                                            </label>
                                            <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                                {t('contact_section.inputs.phone')}
                                            </label>
                                            <input required type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                            {t('contact_section.inputs.email')}
                                        </label>
                                        <input required type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all" />
                                    </div>

                                    {isAppointmentMode && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                                    {t('appointment_modal.form.service_label')}
                                                </label>
                                                <div className="relative">
                                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all appearance-none cursor-pointer">
                                                        <option value="">{t('appointment_modal.form.select_service')}</option>
                                                        {services.map(s => (
                                                            <option key={s} value={s}>{t(`services.items.${s}.title`)}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                                    {t('appointment_modal.form.date')}
                                                </label>
                                                <input type="date" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all text-gray-500" />
                                            </div>
                                        </div>
                                    )}

                                    {!isAppointmentMode && (
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                                {t('contact_section.inputs.subject')}
                                            </label>
                                            <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all" />
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
                                            {isAppointmentMode ? t('appointment_modal.form.notes') : t('contact_section.inputs.message')}
                                        </label>
                                        <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage-500/20 focus:border-sage-500 transition-all resize-none"></textarea>
                                    </div>

                                    <Button type="submit" size="lg" className="w-full shadow-lg shadow-sage-200">
                                        {formStatus === 'submitting' ? (
                                            <span className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Checking...
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {isAppointmentMode ? <Calendar size={18} /> : <Send size={18} />}
                                                {isAppointmentMode ? t('appointment_modal.form.submit') : t('contact_section.inputs.send')}
                                            </span>
                                        )}
                                    </Button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
