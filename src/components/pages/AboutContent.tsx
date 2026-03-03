import React from 'react';
import { motion } from 'framer-motion';
import { Sparkle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function AboutContent() {
    const { hoveredSection, setHoveredSection } = useAppStore();

    return (
        <div className="flex-1 flex flex-col w-full">
            {/* Header Section */}
            <div
                className={`p-8 md:p-16 border-b border-[#1f2937]/20 relative flex justify-center text-center transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'about-header' ? 'opacity-30' : 'opacity-100'}`}
                onMouseEnter={() => setHoveredSection('about-header')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <Sparkle className="absolute top-16 right-16 w-8 h-8 text-[#1f2937]/20 fill-current" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/60 mb-4 block">Our Heritage</span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-[#1f2937]">ABOUT<br />THE AGENCY.</h1>
                </motion.div>
            </div>

            {/* Split Content Area */}
            <div className="flex-1 flex flex-col lg:flex-row">
                {/* Left Side: Large Portrait */}
                <div
                    className={`w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r border-[#1f2937]/20 p-8 md:p-16 flex items-center justify-center relative transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'about-portrait' ? 'opacity-30' : 'opacity-100'}`}
                    onMouseEnter={() => setHoveredSection('about-portrait')}
                    onMouseLeave={() => setHoveredSection(null)}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative w-[80%] max-w-[400px] h-[60vh] rounded-t-full rounded-b-xl overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.3)] z-10 pointer-events-none rounded-t-full rounded-b-xl"></div>
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Agency Founder"
                            className="w-full h-full object-cover filter contrast-[1.1] brightness-95"
                        />
                    </motion.div>
                </div>

                {/* Right Side: Philosophy & Text */}
                <div
                    className={`w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'about-text' ? 'opacity-30' : 'opacity-100'}`}
                    onMouseEnter={() => setHoveredSection('about-text')}
                    onMouseLeave={() => setHoveredSection(null)}
                >
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight mb-8">
                            Redefining<br />Global Beauty.
                        </h2>

                        <div className="space-y-6 text-[#1f2937]/80 text-sm md:text-base font-medium leading-relaxed max-w-md">
                            <p>
                                Founded in 1998, our boutique agency has grown with global ambitions. We are a premier platform uniting the fashion modeling industry's most unique talents with avant-garde designers and worldwide brands.
                            </p>
                            <p>
                                From our offices in Los Angeles and New York, we scout and develop faces that challenge conventional aesthetics, favoring striking individuality, authenticity, and enduring style over fleeting trends.
                            </p>
                            <p>
                                Our comprehensive management approach ensures that our models, like Kim Davidson, build long-lasting, meaningful careers that transcend the runway, combining business acumen with creative impact.
                            </p>
                        </div>

                        {/* Elegant Signature / Decoration */}
                        <div className="mt-12 pt-8 border-t border-[#1f2937]/20 inline-block">
                            <h3 className="font-serif text-xl italic tracking-wider">The Pela Team</h3>
                            <span className="text-[9px] font-bold tracking-[0.2em] uppercase mt-2 block text-[#1f2937]/50">Est. 1998 — NY • LA</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
