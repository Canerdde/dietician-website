import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, X, CheckCircle2, Apple, Carrot, Grape, Cherry, Leaf, Banana } from 'lucide-react';

import imgPersonal from '../assets/service_personal.png';
import imgWeight from '../assets/service_weight.png';
import imgSports from '../assets/service_sports.png';
import imgCorporate from '../assets/service_corporate.png';
import imgOnline from '../assets/service_online.png';
import imgDetox from '../assets/service_detox.png';

const imageMap = {
    personal: imgPersonal,
    weight: imgWeight,
    sports: imgSports,
    corporate: imgCorporate,
    online: imgOnline,
    detox: imgDetox
};

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Services() {
    const { t } = useTranslation();
    const [selectedService, setSelectedService] = useState(null);
    const serviceKeys = ['personal', 'weight', 'sports', 'corporate', 'online', 'detox'];

    return (
        <section className="py-24 relative bg-[#FDFCF8] overflow-hidden" id="services">
            {/* Decorative Healthy Pattern (Scattered Dense) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.12]">
                {/* Top Area */}
                <Apple className="absolute top-[2%] left-[2%] text-red-400 rotate-12" size={64} />
                <Carrot className="absolute top-[8%] right-[12%] text-orange-400 -rotate-45" size={56} />
                <Grape className="absolute top-[5%] left-[45%] text-purple-400 rotate-90" size={48} />
                <Leaf className="absolute top-[12%] right-[2%] text-green-600 rotate-180" size={72} />
                <Cherry className="absolute top-[15%] left-[25%] text-red-500 -rotate-12" size={40} />
                <Banana className="absolute top-[8%] right-[35%] text-yellow-500 rotate-45" size={56} />

                {/* Middle / Sides Area */}
                <Banana className="absolute top-[30%] left-[5%] text-yellow-500 -rotate-12" size={64} />
                <Cherry className="absolute top-[35%] right-[5%] text-red-500 rotate-45" size={52} />
                <Apple className="absolute top-[45%] left-[-2%] text-green-500 rotate-12" size={80} />
                <Leaf className="absolute top-[50%] right-[15%] text-sage-500 -rotate-90" size={100} />
                <Carrot className="absolute top-[60%] left-[8%] text-orange-400 rotate-90" size={48} />
                <Grape className="absolute top-[55%] left-[30%] text-purple-300 rotate-180" size={44} />
                <Apple className="absolute top-[40%] right-[25%] text-red-300 -rotate-45" size={36} />

                {/* Bottom Area (Below Cards) */}
                <Grape className="absolute bottom-[25%] right-[2%] text-purple-400 -rotate-12" size={60} />
                <Leaf className="absolute bottom-[15%] left-[30%] text-green-600 rotate-45" size={56} />
                <Banana className="absolute bottom-[5%] right-[20%] text-yellow-500 -rotate-45" size={72} />
                <Cherry className="absolute bottom-[8%] left-[5%] text-red-500 rotate-12" size={48} />
                <Apple className="absolute bottom-[2%] right-[5%] text-red-400 -rotate-12" size={52} />
                <Carrot className="absolute bottom-[20%] left-[15%] text-orange-500 rotate-12" size={64} />

                {/* Random Fillers */}
                <Leaf className="absolute top-[25%] right-[35%] text-sage-400 rotate-45 opacity-50" size={40} />
                <Carrot className="absolute bottom-[35%] left-[20%] text-orange-300 -rotate-12 opacity-50" size={44} />
                <Apple className="absolute top-[70%] right-[10%] text-green-400 -rotate-90 opacity-60" size={48} />
                <Grape className="absolute bottom-[50%] left-[5%] text-purple-300 rotate-45 opacity-60" size={52} />
            </div>

            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sage-100/40 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-50/60 rounded-full blur-[80px] -z-10 -translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-sage-100 shadow-sm mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
                        <span className="text-sage-600 font-medium text-xs uppercase tracking-widest">
                            {t('services.badge')}
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6"
                    >
                        {t('services.title')}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-600 text-lg md:text-xl font-light leading-relaxed"
                    >
                        {t('services.description')}
                    </motion.p>
                </div>

                {/* Cards Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {serviceKeys.map((key, index) => {
                        const imgSrc = imageMap[key];
                        return (
                            <motion.div key={index} variants={item} className="h-full">
                                <div
                                    onClick={() => setSelectedService(key)}
                                    className="group h-full bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:border-sage-200 shadow-sm hover:shadow-2xl hover:shadow-sage-100/50 transition-all duration-500 flex flex-col cursor-pointer"
                                >
                                    {/* Image Section */}
                                    <div className="relative h-64 overflow-hidden">
                                        <div className="absolute inset-0 bg-sage-900/0 group-hover:bg-sage-900/10 transition-colors duration-500 z-10" />
                                        <motion.img
                                            layoutId={`image-${key}`}
                                            src={imgSrc}
                                            alt={t(`services.items.${key}.title`)}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                        />
                                        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                                            <ArrowUpRight className="text-sage-600 w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-8 flex flex-col flex-grow relative">
                                        {/* Index Number Background */}
                                        <span className="absolute top-4 right-6 text-6xl font-bold text-gray-50 opacity-50 select-none group-hover:text-sage-50 transition-colors duration-500 font-serif">
                                            0{index + 1}
                                        </span>

                                        <motion.h3 layoutId={`title-${key}`} className="text-2xl font-bold text-gray-900 mb-4 relative z-10 group-hover:text-sage-700 transition-colors duration-300">
                                            {t(`services.items.${key}.title`)}
                                        </motion.h3>

                                        <p className="text-gray-600 leading-relaxed mb-8 relative z-10 text-base font-light flex-grow">
                                            {t(`services.items.${key}.desc`)}
                                        </p>

                                        <div className="pt-6 border-t border-gray-100 mt-auto flex items-center justify-between group/link">
                                            <span className="text-sage-600 font-medium text-sm tracking-wide uppercase group-hover:text-sage-800 transition-colors">
                                                {t('services.view_details')}
                                            </span>
                                            <span className="w-8 h-8 rounded-full bg-sage-50 flex items-center justify-center group-hover:bg-sage-500 group-hover:text-white transition-all duration-300">
                                                <ArrowUpRight className="w-4 h-4 transform group-hover/link:rotate-45 transition-transform duration-300" />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedService && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
                        />
                        <motion.div
                            layoutId={`card-${selectedService}`}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] md:w-[90%] max-w-4xl max-h-[90dvh] bg-white rounded-[2rem] shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row"
                        >
                            <button
                                onClick={() => setSelectedService(null)}
                                className="absolute top-4 right-4 z-30 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors"
                                style={{ WebkitTapHighlightColor: 'transparent' }}
                            >
                                <X className="text-gray-800" size={24} />
                            </button>

                            <div className="w-full md:w-1/2 h-48 md:h-auto relative shrink-0">
                                <motion.img
                                    layoutId={`image-${selectedService}`}
                                    src={imageMap[selectedService]}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                            </div>

                            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                                <motion.h3
                                    layoutId={`title-${selectedService}`}
                                    className="text-3xl font-bold text-gray-900 mb-6"
                                >
                                    {t(`services.items.${selectedService}.title`)}
                                </motion.h3>

                                <div className="space-y-6">
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        {t(`services.items.${selectedService}.details`) || t(`services.items.${selectedService}.desc`)}
                                    </p>

                                    <div className="space-y-3">
                                        <h4 className="font-semibold text-sage-900">{t('services.benefits.title')}</h4>
                                        <ul className="space-y-2">
                                            <li className="flex items-center gap-2 text-gray-600">
                                                <CheckCircle2 size={18} className="text-sage-500" />
                                                <span>{t('services.benefits.item1')}</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-gray-600">
                                                <CheckCircle2 size={18} className="text-sage-500" />
                                                <span>{t('services.benefits.item2')}</span>
                                            </li>
                                            <li className="flex items-center gap-2 text-gray-600">
                                                <CheckCircle2 size={18} className="text-sage-500" />
                                                <span>{t('services.benefits.item3')}</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <button
                                        onClick={() => {
                                            setSelectedService(null);
                                            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="w-full py-4 bg-sage-600 text-white rounded-xl font-medium hover:bg-sage-700 transition-colors mt-4"
                                    >
                                        {t('services.book_appointment')}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
}
