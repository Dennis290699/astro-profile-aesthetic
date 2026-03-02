import React from 'react';
import Navbar from './Navbar';
import HistoryBlock from './HistoryBlock';
import BeautyBlock from './BeautyBlock';
import HeroBlock from './HeroBlock';
import ProfileBlock from './ProfileBlock';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#f1ebd8] text-[#1f2937] font-sans overflow-hidden flex justify-center">
            {/* Background Gradient / Splashes could go here */}
            <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-30">
                {/* Subtle radial gradients simulating the watercolor backdrop of the reference */}
                <div className="absolute top-0 left-10 w-96 h-96 bg-orange-300/30 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-[120px]" />
                <div className="absolute top-1/4 right-10 w-80 h-80 bg-orange-300/20 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-[1400px] border-x border-[#1f2937]/20 flex flex-col min-h-screen relative z-10">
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
