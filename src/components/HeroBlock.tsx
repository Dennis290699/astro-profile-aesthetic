import React from 'react';
import { motion } from 'framer-motion';
import { Sparkle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function HeroBlock() {
    const { hoveredSection, setHoveredSection } = useAppStore();
    const isDimmed = hoveredSection && hoveredSection !== 'hero';

    return (
        <div
            onMouseEnter={() => setHoveredSection('hero')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`flex-1 p-8 md:p-12 pb-32 flex flex-col justify-end relative transition-opacity duration-500 ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
        >
            {/* Industry Leader Badge */}
            <div className="absolute left-8 md:left-12 top-[40%] flex items-center space-x-4">
                <Sparkle className="w-4 h-4 text-[#1f2937] fill-current" />
                <span className="text-sm font-semibold text-[#1f2937]/80 flex items-center">
                    Industry Leader <span className="w-8 h-[1px] bg-[#1f2937] mx-3"></span> Since 1980,
                </span>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-[4rem] md:text-[6rem] lg:text-[7.5rem] leading-[0.9] tracking-tight uppercase mt-24"
            >
                <div className="flex flex-col">
                    <span className="z-10 block">Fashions Fade,</span>
                    <div className="flex items-center space-x-6 mt-2">
                        <span>Style is</span>
                        <Sparkle className="w-12 h-12 md:w-16 md:h-16 text-[#1f2937] fill-current" />
                    </div>
                    <div className="flex items-center space-x-4 md:space-x-8 mt-2">
                        {/* Playful squiggle line */}
                        <svg viewBox="0 0 150 30" className="w-24 md:w-48 stroke-[#1f2937] fill-none shrink-0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5,15 Q20,-5 35,15 T65,15 T95,15 T125,15 T145,15" />
                        </svg>
                        <span>Eternal.</span>
                    </div>
                </div>
            </motion.div>

            {/* Join US Block */}
            <div className="absolute lg:-bottom-6 lg:left-64 bottom-8 right-8 flex items-center space-x-4 z-20">

                {/* Curving decorative arrow */}
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="w-16 h-16 text-[#1f2937]/30 absolute -left-16 bottom-0 rotate-180 scale-y-[-1]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-3 3m0 0l-3-3m3 3V9a6 6 0 0112 0v3" />
                </svg>

                <div className="w-32 h-14 md:w-40 md:h-16 rounded-full overflow-hidden relative border border-[#1f2937]/10" style={{ transform: 'rotate(-5deg)' }}>
                    <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Join Us"
                        className="w-full h-full object-cover filter sepia-[0.2] hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl md:text-3xl font-serif uppercase leading-none tracking-tighter">
                        Join<br /><span className="text-lg md:text-2xl">Us</span>
                    </span>
                    <span className="text-[10px] md:text-xs text-[#1f2937]/60 max-w-[120px] mt-2 leading-snug font-medium">Get an early-access for curated mentorship</span>
                </div>

                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="w-12 h-12 text-[#1f2937]/30 absolute -right-16 top-0 rotate-45">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-3 3m0 0l-3-3m3 3V9a6 6 0 0112 0v3" />
                </svg>

            </div>
        </div>
    );
}
