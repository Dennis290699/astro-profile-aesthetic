import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkle } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function ProfileBlock() {
    const { hoveredSection, setHoveredSection } = useAppStore();
    const isDimmed = hoveredSection && hoveredSection !== 'profile';

    return (
        <div
            onMouseEnter={() => setHoveredSection('profile')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`flex-1 p-8 md:p-12 flex flex-col relative h-full transition-opacity duration-500 ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
        >
            {/* Decorative background sparkles */}
            <Sparkle className="absolute top-16 left-12 w-8 h-8 text-[#1f2937]/10 fill-current" />
            <Sparkle className="absolute bottom-[40%] right-8 w-6 h-6 text-[#1f2937]/10 fill-current" />
            <Sparkle className="absolute bottom-48 right-16 w-10 h-10 text-[#1f2937]/10 fill-current" />

            {/* Main Image Capsule Wrapper centered */}
            <div className="flex-1 flex flex-col items-center justify-center relative mt-8 sm:mt-16 mb-40 sm:mb-48 lg:mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-[75%] sm:w-[80%] max-w-[320px] max-h-[45vh] lg:max-h-[60vh] xl:max-h-[550px] aspect-[1/1.3] rounded-t-full rounded-b-full overflow-hidden border border-[#1f2937]/20 relative"
                >
                    {/* Internal shadow matching reference style */}
                    <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.1)] z-10 pointer-events-none rounded-t-full rounded-b-full"></div>
                    <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Kim Davidson"
                        className="w-full h-full object-cover filter contrast-[1.05] brightness-95 transition-all duration-700 object-center"
                    />
                </motion.div>

                {/* Rotating Colored Badge */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-4 -left-2 sm:-left-4 xl:-left-12 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-tr from-[#f97316] via-[#fcd34d] to-[#5eead4] p-1.5 shadow-xl z-20"
                    style={{ mixBlendMode: 'multiply' }}
                >
                    <div className="w-full h-full relative border border-[#1f2937]/30 rounded-full flex items-center justify-center">
                        <Sparkle className="w-4 h-4 sm:w-6 sm:h-6 text-[#1f2937] fill-current" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1f2937]">
                                <path id="curve" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="transparent" />
                                <text>
                                    <textPath href="#curve" startOffset="0%">
                                        • THE BEAUTY WITHIN • THE BEAUTY WITHIN
                                    </textPath>
                                </text>
                            </svg>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bio Area - Absolute positioned at the bottom */}
            <div className="absolute bottom-8 left-8 right-8 xl:left-12 xl:right-12">
                <div className="flex justify-between items-end mb-4 border-b border-[#1f2937]/50 pb-2">
                    <h3 className="font-serif text-2xl uppercase tracking-wide">
                        Kim Davidson <span className="text-[10px] font-sans font-bold tracking-widest ml-3 text-[#1f2937]/80">MODEL // STUDENT</span>
                    </h3>
                    <div className="flex items-center space-x-6 pb-1">
                        <button className="hover:-translate-x-1 transition-transform group"><ArrowLeft className="w-4 h-4 text-[#1f2937]/60 group-hover:text-[#1f2937]" /></button>
                        <button className="hover:translate-x-1 transition-transform"><ArrowRight className="w-5 h-5 bg-[#1f2937] text-[#f1ebd8] rounded-full p-1" /></button>
                    </div>
                </div>
                <p className="text-[11px] leading-relaxed text-[#1f2937]/70 font-medium max-w-sm mb-6 pr-4">
                    After a few years travelling as a model, Kim is now combining her work career with a Business Science degree, majoring in Finance. Her side-kick career is refashioning old discarded clothes and fabric, which she hopes to combine with the business skills she develops during her studies, to find new paths for sustainable fashion.
                </p>
                <a href="#" className="text-xs font-bold flex items-center group uppercase tracking-widest">
                    Discover Now
                    <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </a>
            </div>
        </div>
    );
}
