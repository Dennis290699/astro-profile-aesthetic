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
            className={`flex-1 p-8 md:p-12 flex flex-col justify-between relative transition-opacity duration-500 ${isDimmed ? 'opacity-30' : 'opacity-100'} overflow-hidden min-h-[500px] lg:min-h-0`}
        >
            {/* Top area for Badge */}
            <div className="flex-none pt-4 md:pt-12">
                <div className="flex items-center space-x-2 md:space-x-4">
                    <Sparkle className="w-3 h-3 md:w-4 md:h-4 text-[#1f2937] fill-current" />
                    <span className="text-[10px] md:text-sm font-semibold text-[#1f2937]/80 flex items-center">
                        Industry Leader <span className="w-6 md:w-8 h-[1px] bg-[#1f2937] mx-2 md:mx-3"></span> Since 1980,
                    </span>
                </div>
            </div>

            {/* Middle area for Typography */}
            <div className="flex-1 flex flex-col justify-center mt-12 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-serif text-[15vw] sm:text-[5.5rem] md:text-[7rem] lg:text-[6.5vw] xl:text-[7.5rem] leading-[0.9] tracking-tighter uppercase pb-4"
                >
                    <div className="flex flex-col relative z-20">
                        <span className="z-10 block">Fashions</span>
                        <span className="z-10 block">Fade,</span>
                        <div className="flex items-center space-x-3 md:space-x-4 mt-1 md:mt-2">
                            <span>Style is</span>
                            <Sparkle className="w-8 h-8 md:w-16 md:h-16 text-[#1f2937] fill-current" />
                        </div>
                        <div className="flex items-center mt-1 md:mt-2 flex-wrap sm:flex-nowrap space-x-2 md:space-x-4">
                            {/* Playful squiggle line */}
                            <svg viewBox="0 0 150 30" className="w-[15vw] max-w-[120px] stroke-[#1f2937] fill-none shrink-0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5,15 Q20,-5 35,15 T65,15 T95,15 T125,15 T145,15" />
                            </svg>
                            <span>Eternal.</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom area for "Join US" Block */}
            <div className="flex-none flex justify-end lg:justify-end xl:justify-center pr-4 md:pr-0 pb-4">
                <div className="relative flex items-center space-x-2 md:space-x-4 z-20 scale-75 origin-right md:scale-90 lg:scale-100">
                    {/* Curving decorative arrow */}
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-[#1f2937]/30 absolute -left-12 md:-left-16 bottom-0 rotate-180 scale-y-[-1]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-3 3m0 0l-3-3m3 3V9a6 6 0 0112 0v3" />
                    </svg>

                    <div className="w-24 h-10 md:w-40 md:h-16 rounded-full overflow-hidden relative border border-[#1f2937]/10" style={{ transform: 'rotate(-5deg)' }}>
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
                        <span className="text-[9px] md:text-xs text-[#1f2937]/60 max-w-[100px] md:max-w-[120px] mt-1 md:mt-2 leading-snug font-medium">Get an early-access for curated mentorship</span>
                    </div>

                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor" className="w-10 h-10 md:w-12 md:h-12 text-[#1f2937]/30 absolute -right-12 md:-right-16 top-0 rotate-45">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-3 3m0 0l-3-3m3 3V9a6 6 0 0112 0v3" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
