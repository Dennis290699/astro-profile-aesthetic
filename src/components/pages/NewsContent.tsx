import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const newsItems = [
    {
        id: 1,
        date: "MARCH 15, 2026",
        title: "NEW FACES OF PARIS FASHION WEEK",
        category: "EDITORIAL",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        excerpt: "Discover the breakout stars who dominated the runways this season, redefining modern elegance.",
        sectionRef: 'news-1'
    },
    {
        id: 2,
        date: "FEBRUARY 28, 2026",
        title: "THE SUSTAINABLE REVOLUTION",
        category: "INDUSTRY",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        excerpt: "How our agency is pledging to a carbon-neutral footprint and promoting eco-conscious brands.",
        sectionRef: 'news-2'
    },
    {
        id: 3,
        date: "JANUARY 10, 2026",
        title: "KIM DAVIDSON: THE BEAUTY WITHIN",
        category: "SPOTLIGHT",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        excerpt: "An exclusive interview with our rising star on balancing a finance degree with global campaigns.",
        sectionRef: 'news-3'
    }
];

export default function NewsContent() {
    const { hoveredSection, setHoveredSection } = useAppStore();

    return (
        <div className="flex-1 flex flex-col w-full">
            {/* Header Section */}
            <div
                className={`p-8 md:p-16 border-b border-[#1f2937]/20 relative transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'news-header' ? 'opacity-30' : 'opacity-100'}`}
                onMouseEnter={() => setHoveredSection('news-header')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <Sparkle className="absolute top-12 left-8 w-6 h-6 text-[#1f2937]/20 fill-current" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/60 mb-4 block">Journals & Updates</span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-[#1f2937]">LATEST<br />NEWS.</h1>
                </motion.div>
            </div>

            {/* News Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 flex-1">
                {newsItems.map((item, index) => (
                    <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        className={`p-8 border-b md:border-b-0 border-[#1f2937]/20 flex flex-col group cursor-pointer transition-opacity duration-500 ${hoveredSection && hoveredSection !== item.sectionRef ? 'opacity-30' : 'opacity-100'} ${index !== newsItems.length - 1 ? 'md:border-r' : ''}`}
                        onMouseEnter={() => setHoveredSection(item.sectionRef)}
                        onMouseLeave={() => setHoveredSection(null)}
                    >
                        <div className="w-full h-64 md:h-80 overflow-hidden mb-6 relative rounded-t-full rounded-b-md border border-[#1f2937]/10">
                            <div className="absolute inset-0 bg-[#f5e6d3] opacity-20 mix-blend-multiply z-10 pointer-events-none"></div>
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-1000"
                            />
                        </div>

                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[9px] font-bold tracking-widest uppercase border border-[#1f2937]/20 px-2 py-1 rounded-full">{item.category}</span>
                            <span className="text-[10px] text-[#1f2937]/60 font-medium tracking-wider">{item.date}</span>
                        </div>

                        <h2 className="font-serif text-2xl uppercase tracking-wide mb-3 group-hover:text-[#b45309] transition-colors">{item.title}</h2>

                        <p className="text-[11px] leading-relaxed text-[#1f2937]/70 font-medium mb-6 flex-1">
                            {item.excerpt}
                        </p>

                        <div className="mt-auto">
                            <span className="text-xs font-bold flex items-center group-hover:tracking-widest transition-all duration-300 uppercase">
                                Read Article
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                            </span>
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    );
}
