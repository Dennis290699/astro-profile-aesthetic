import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export default function BeautyBlock() {
    const { hoveredSection, setHoveredSection } = useAppStore();
    const isDimmed = hoveredSection && hoveredSection !== 'beauty';

    return (
        <div
            onMouseEnter={() => setHoveredSection('beauty')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`flex-1 p-8 md:p-12 flex flex-col justify-between min-h-[300px] transition-opacity duration-500 ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
        >
            <div>
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl md:text-5xl font-serif mb-6 uppercase"
                >
                    The Beauty Within.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-[#1f2937]/80 text-sm leading-relaxed max-w-sm font-medium"
                >
                    We are a global platform for the fashion modeling industry. Our goal is to unite designers, clients, and artists in one site.
                    <br /><br />
                    We offer unique cooperation opportunities and the largest selection of leading brands on one platform.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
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
