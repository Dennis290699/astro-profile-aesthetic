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

            {/* Cinematic Background Glow for Profile Arch */}
            <div className="absolute top-[10%] xl:top-[5%] left-[10%] w-[80%] h-[80%] bg-[#f5e6d3] opacity-40 blur-[80px] rounded-full pointer-events-none z-0"></div>

            {/* Main Image Capsule Wrapper centered */}
            <div className="flex-1 flex flex-col items-center justify-center mt-8 sm:mt-16 mb-40 sm:mb-48 lg:mb-32 z-10 w-full">
                <div className="relative w-[85%] sm:w-[90%] max-w-[400px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full h-[65vh] lg:h-[75vh] xl:h-[700px] rounded-t-full rounded-b-[40%] sm:rounded-b-[45%] overflow-hidden relative border border-[#1f2937]/15 shadow-2xl shadow-[#1f2937]/10"
                    >
                        {/* Internal shadow matching reference style */}
                        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.3)] z-10 pointer-events-none rounded-t-full rounded-b-[40%] sm:rounded-b-[45%]"></div>
                        {/* Image inner border frame */}
                        <div className="absolute inset-[1px] border border-[#1f2937]/10 rounded-t-full rounded-b-[40%] sm:rounded-b-[45%] z-20 pointer-events-none"></div>
                        <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.8 }}
                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Kim Davidson"
                            className="w-full h-full object-cover filter contrast-[1.1] brightness-95 transition-all duration-700 object-center"
                        />
                    </motion.div>

                    {/* Elegantly Refined Opaque Badge - Optimized to be static to save resources */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute top-8 -left-10 sm:top-12 sm:-left-12 lg:top-20 lg:-left-16 w-28 h-28 sm:w-36 sm:h-36 md:w-36 md:h-36 lg:w-44 lg:h-44 rounded-full bg-[#f1ebd8] border border-[#1f2937]/15 shadow-xl z-20 flex items-center justify-center p-2 cursor-pointer"
                    >
                        <div className="w-full h-full relative rounded-full border-[0.5px] border-[#1f2937]/25 flex items-center justify-center bg-transparent">
                            <Sparkle className="w-4 h-4 sm:w-6 sm:h-6 text-[#1f2937] fill-current opacity-80 drop-shadow-sm" />
                            <div className="absolute inset-0 flex items-center justify-center animate-none">
                                <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 text-[8.5px] font-sans font-semibold uppercase tracking-[0.25em] text-[#1f2937] opacity-80">
                                    <path id="curve" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                                    <text>
                                        <textPath href="#curve" startOffset="0%">
                                            • EXCLUSIVE TALENT • PREMIUM AESTHETICS
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                </div>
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
                <p className="text-[10px] leading-[1.6] text-[#1f2937]/70 font-medium max-w-[300px] mb-6 pr-4">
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
