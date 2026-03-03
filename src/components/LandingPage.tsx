import React from 'react';
import Navbar from './Navbar';
import HistoryBlock from './HistoryBlock';
import BeautyBlock from './BeautyBlock';
import HeroBlock from './HeroBlock';
import ProfileBlock from './ProfileBlock';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#f1ebd8] text-[#1f2937] font-sans flex justify-center overflow-x-hidden">
            {/* Background Gradient / Splashes simulating the reference watercolor backdrop */}
            <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-80 z-0">
                <div className="absolute top-[-10%] left-[-15%] w-[1000px] h-[1000px] bg-[#fca5a5] rounded-full blur-[140px] opacity-60" />
                <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-[#fed7aa] rounded-full blur-[160px] opacity-50" />
                <div className="absolute bottom-[-15%] left-[10%] w-[1200px] h-[900px] bg-[#ffedd5] rounded-full blur-[180px] opacity-70" />
            </div>

            {/* Global Decorative Sparkles (Stars) matching reference */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
                <svg className="absolute top-32 right-[45%] w-10 h-10 text-[#1f2937]/30" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z" />
                </svg>
                <svg className="absolute bottom-64 left-[15%] w-8 h-8 text-[#1f2937]/20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z" />
                </svg>
                <svg className="absolute top-24 right-24 w-12 h-12 text-[#1f2937]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <path d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z" />
                </svg>
                <svg className="absolute bottom-32 right-12 w-16 h-16 text-[#1f2937]/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <path d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z" />
                </svg>
            </div>

            <div className="w-full max-w-[1400px] border-x border-[#1f2937]/20 flex flex-col min-h-screen relative z-20">
                <Navbar />

                {/* Main Grid Wrapper */}
                <div className="flex-1 flex flex-col lg:flex-row">

                    {/* Left Area */}
                    <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-[#1f2937]/20">
                        {/* Top Text Blocks Row */}
                        <div className="flex flex-col md:flex-row border-b border-[#1f2937]/20">
                            <HistoryBlock />
                            <BeautyBlock />
                        </div>

                        {/* Hero Text Area with specialized layout */}
                        <div className="flex-1 relative flex">
                            <HeroBlock />
                            {/* Vertical Booking Text */}
                            <div className="hidden lg:flex flex-col items-center justify-center border-l border-[#1f2937]/20 w-16 shrink-0">
                                <span className="transform -rotate-90 whitespace-nowrap text-xs font-semibold tracking-widest uppercase">
                                    FOR BOOKING INQUIRIES : CONTACT@PELATEAM.CO
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Area (Profile Image Block) */}
                    <div className="w-full lg:w-[480px] xl:w-[550px] shrink-0 flex flex-col bg-[#f5e6d3]/10 relative">
                        <ProfileBlock />
                    </div>

                </div>
            </div>
        </div>
    );
}
