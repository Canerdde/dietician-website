import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, User, X, Clock, Share2 } from 'lucide-react';

import imgSmoothie from '../assets/blog_smoothie.png';
import imgSustainable from '../assets/blog_sustainable.png';
import imgWorkout from '../assets/blog_workout.png';

const blogPosts = [
    {
        key: 'smoothie',
        image: imgSmoothie,
        date: '15.01.2024',
        author: 'Dyt. Caner Dedeoğlu',
        categoryKey: 'recipes',
        readTime: '3'
    },
    {
        key: 'sustainable',
        image: imgSustainable,
        date: '10.01.2024',
        author: 'Dyt. Caner Dedeoğlu',
        categoryKey: 'lifestyle',
        readTime: '5'
    },
    {
        key: 'workout',
        image: imgWorkout,
        date: '05.01.2024',
        author: 'Dyt. Caner Dedeoğlu',
        categoryKey: 'sports_nutrition',
        readTime: '4'
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Blog() {
    const { t } = useTranslation();
    const [selectedPost, setSelectedPost] = useState(null);

    // Helper function to handle new line characters in translation
    const formatContent = (content) => {
        if (!content) return null;
        return content.split('\n').map((str, index) => (
            <React.Fragment key={index}>
                {str}
                <br />
            </React.Fragment>
        ));
    };

    return (
        <section className="py-24 bg-[#FAFAF9] relative overflow-hidden" id="blog">
            {/* Subtle Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#A8A29E 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-sage-100/40 rounded-full blur-[80px] -z-10 translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-orange-50/50 rounded-full blur-[60px] -z-10 -translate-x-1/2" />
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sage-600 font-bold tracking-wider text-sm uppercase bg-sage-50 px-4 py-1 rounded-full border border-sage-100"
                    >
                        {t('blog.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-4 text-sage-900 leading-tight"
                    >
                        {t('blog.title')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mt-6 text-lg leading-relaxed"
                    >
                        {t('blog.description')}
                    </motion.p>
                </div>

                {/* Blog Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                >
                    {blogPosts.map((post, index) => (
                        <motion.div key={index} variants={item} className="group cursor-pointer" onClick={() => setSelectedPost(post)}>
                            <div className="relative overflow-hidden rounded-2xl mb-6 shadow-md border border-gray-100">
                                {/* Image */}
                                <div className="aspect-[4/3] overflow-hidden">
                                    <motion.img
                                        layoutId={`blog-image-${post.key}`}
                                        src={post.image}
                                        alt={t(`blog.items.${post.key}.title`)}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    />
                                </div>

                                {/* Category Tag */}
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-sage-700 uppercase tracking-wide shadow-sm">
                                    {t(`blog.categories.${post.categoryKey}`)}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium uppercase tracking-wider">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} className="text-sage-500" />
                                        <span>{post.date}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock size={14} className="text-sage-500" />
                                        <span>{post.readTime} {t('blog.min_read')}</span>
                                    </div>
                                </div>

                                <motion.h3
                                    layoutId={`blog-title-${post.key}`}
                                    className="text-xl font-bold text-gray-900 group-hover:text-sage-700 transition-colors leading-snug"
                                >
                                    {t(`blog.items.${post.key}.title`)}
                                </motion.h3>

                                <p className="text-gray-600 line-clamp-2 leading-relaxed">
                                    {t(`blog.items.${post.key}.desc`)}
                                </p>

                                <div className="pt-2 flex items-center gap-2 text-sage-600 font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                                    <span>{t('blog.read_more')}</span>
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedPost && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedPost(null)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
                        />
                        <motion.div
                            layoutId={`blog-card-${selectedPost.key}`}
                            className="fixed top-[5%] bottom-[5%] md:top-[10%] md:bottom-[10%] left-0 right-0 mx-auto w-[90%] max-w-3xl bg-white rounded-[2rem] shadow-2xl z-50 overflow-hidden flex flex-col"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedPost(null)}
                                className="absolute top-4 right-4 z-30 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-sm"
                            >
                                <X className="text-gray-800" size={24} />
                            </button>

                            {/* Image Header */}
                            <div className="h-64 md:h-80 shrink-0 relative">
                                <motion.img
                                    layoutId={`blog-image-${selectedPost.key}`}
                                    src={selectedPost.image}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
                                    <div className="flex items-center gap-4 text-sm font-medium mb-2 opacity-90">
                                        <span className="bg-sage-600 px-2 py-0.5 rounded text-white">{t(`blog.categories.${selectedPost.categoryKey}`)}</span>
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {selectedPost.date}</span>
                                        <span className="flex items-center gap-1"><User size={14} /> {selectedPost.author}</span>
                                    </div>
                                    <motion.h3
                                        layoutId={`blog-title-${selectedPost.key}`}
                                        className="text-2xl md:text-4xl font-bold leading-tight"
                                    >
                                        {t(`blog.items.${selectedPost.key}.title`)}
                                    </motion.h3>
                                </div>
                            </div>

                            {/* Content Body */}
                            <div className="p-8 md:p-12 overflow-y-auto">
                                <div className="prose prose-sage prose-lg max-w-none text-gray-600 leading-relaxed font-light">
                                    <p className="text-xl text-gray-800 font-normal mb-6">
                                        {t(`blog.items.${selectedPost.key}.desc`)}
                                    </p>
                                    <hr className="border-gray-100 my-6" />
                                    <div>
                                        {formatContent(t(`blog.items.${selectedPost.key}.content`))}
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-between">
                                    <span className="text-sm text-gray-400">{t('blog.like_post')}</span>
                                    <div className="flex gap-2">
                                        <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:bg-sage-50 hover:text-sage-700 hover:border-sage-200 transition-all text-sm font-medium">
                                            <Share2 size={16} /> {t('blog.share')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
}
