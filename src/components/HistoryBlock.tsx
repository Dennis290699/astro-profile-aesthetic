import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export default function HistoryBlock() {
    const { hoveredSection, setHoveredSection } = useAppStore();
    const isDimmed = hoveredSection && hoveredSection !== 'history';

    return (
        <div
            onMouseEnter={() => setHoveredSection('history')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`flex-1 p-8 md:p-12 border-r border-[#1f2937]/20 flex flex-col justify-between min-h-[300px] transition-opacity duration-500 ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
        >
            <div>
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-serif mb-6 uppercase"
                >
                    History.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-[#1f2937]/80 text-sm leading-relaxed max-w-sm font-medium"
                >
                    A boutique agency with global ambitions. It was founded in 1998. Their clients have included Chanel, Lancome, Revlon, Gucci, Apple, Nike, and many others. It has offices in both LA and New York.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8"
            >
                <a href="#" className="text-xs font-bold flex items-center group uppercase tracking-widest">
                    Read More
                    <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </a>
            </motion.div>
        </div>
    );
}
