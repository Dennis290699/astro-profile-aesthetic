import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkle, Plus, Minus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const faqs = [
    {
        question: "How do I submit my portfolio for representation?",
        answer: "We accept digital portfolios year-round. Please send your digitals (clear face, full body, no makeup), measurements, and contact information to scouting@pelateam.co. We review all submissions within 14 business days."
    },
    {
        question: "What are your specific height requirements?",
        answer: "While traditional editorial standards generally require 5'9\"+ for women and 6'1\"+ for men, our agency actively challenges these norms. We prioritize unique facial structure, strong presence, and distinct personality over strict height metrics."
    },
    {
        question: "Do you represent talent outside of fashion modeling?",
        answer: "Yes, our 'The Beauty Within' division represents multifaceted artists, actors, and digital creators who align with our high-end aesthetic and brand values."
    },
    {
        question: "How are booking rates determined?",
        answer: "Rates vary significantly based on the client, usage rights (e.g., print, digital, global buyout), and the model's current tier. All rate negotiations are handled exclusively by our specialized booking agents."
    }
];

export default function SupportContent() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { hoveredSection, setHoveredSection } = useAppStore();

    return (
        <div className="flex-1 flex flex-col w-full relative">
            {/* Header Section */}
            <div
                className={`p-8 md:p-16 border-b border-[#1f2937]/20 relative flex flex-col items-center text-center transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'support-header' ? 'opacity-30' : 'opacity-100'}`}
                onMouseEnter={() => setHoveredSection('support-header')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <Sparkle className="absolute top-16 left-1/4 w-6 h-6 text-[#1f2937]/20 fill-current" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/60 mb-4 block">Help Center</span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-[#1f2937]">CLIENT<br />SUPPORT.</h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-8 max-w-md text-[#1f2937]/70 text-sm font-medium leading-relaxed"
                >
                    Find answers to frequently asked questions regarding representation, bookings, and our operational guidelines.
                </motion.p>
            </div>

            {/* FAQ Accordion Area */}
            <div
                className={`flex-1 max-w-4xl mx-auto w-full p-8 md:p-16 transition-opacity duration-500 ${hoveredSection && hoveredSection !== 'support-faq' ? 'opacity-30' : 'opacity-100'}`}
                onMouseEnter={() => setHoveredSection('support-faq')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <div className="border-t border-[#1f2937]/20">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="border-b border-[#1f2937]/20"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full py-8 flex items-center justify-between text-left group"
                                >
                                    <h3 className="font-serif text-xl md:text-2xl tracking-wide group-hover:text-[#b45309] transition-colors pr-8">
                                        {faq.question}
                                    </h3>
                                    <div className="w-8 h-8 rounded-full border border-[#1f2937]/30 flex items-center justify-center flex-shrink-0 group-hover:border-[#1f2937] transition-colors">
                                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-8 text-[#1f2937]/80 text-sm font-medium leading-relaxed max-w-2xl">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Additional Help Block */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <p className="text-[10px] font-bold tracking-widest uppercase text-[#1f2937]/50 mb-2">Still need help?</p>
                    <a href="/contact" className="font-serif text-2xl hover:text-[#b45309] transition-colors border-b border-[#1f2937]/20 pb-1">Contact our team</a>
                </motion.div>
            </div>
        </div>
    );
}
