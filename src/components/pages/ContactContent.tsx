import React from 'react';
import { motion } from 'framer-motion';
import { Sparkle, ArrowRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ContactContent() {
    const { hoveredSection, setHoveredSection } = useAppStore();

    return (
        <div className="flex-1 flex flex-col w-full">
            {/* Header Section */}
            <div
                className={`p - 8 md: p - 16 border - b border - [#1f2937] / 20 relative transition - opacity duration - 500 ${hoveredSection && hoveredSection !== 'contact-header' ? 'opacity-30' : 'opacity-100'} `}
                onMouseEnter={() => setHoveredSection('contact-header')}
                onMouseLeave={() => setHoveredSection(null)}
            >
                <Sparkle className="absolute top-12 right-1/4 w-5 h-5 text-[#1f2937]/30 fill-current" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/60 mb-4 block">Inquiries</span>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-[#1f2937]">GET IN<br />TOUCH.</h1>
                </motion.div>
            </div>

            {/* Split Content Area */}
            <div className="flex-1 flex flex-col md:flex-row">
                {/* Left Side: Contact Form */}
                <div
                    className={`w - full md: w - [60 %] border - b md: border - b - 0 md: border - r border - [#1f2937] / 20 p - 8 md: p - 16 transition - opacity duration - 500 ${hoveredSection && hoveredSection !== 'contact-form' ? 'opacity-30' : 'opacity-100'} `}
                    onMouseEnter={() => setHoveredSection('contact-form')}
                    onMouseLeave={() => setHoveredSection(null)}
                >
                    <motion.form
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col space-y-12 max-w-xl"
                    >
                        <div className="relative group">
                            <input type="text" id="name" required className="w-full bg-transparent border-b border-[#1f2937]/30 py-4 text-lg focus:outline-none focus:border-[#1f2937] transition-colors peer placeholder-transparent" placeholder="Name" />
                            <label htmlFor="name" className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest uppercase text-[#1f2937]/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#1f2937]/40 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-[10px] peer-focus:text-[#1f2937]">Your Name</label>
                        </div>

                        <div className="relative group">
                            <input type="email" id="email" required className="w-full bg-transparent border-b border-[#1f2937]/30 py-4 text-lg focus:outline-none focus:border-[#1f2937] transition-colors peer placeholder-transparent" placeholder="Email" />
                            <label htmlFor="email" className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest uppercase text-[#1f2937]/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#1f2937]/40 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-[10px] peer-focus:text-[#1f2937]">Email Address</label>
                        </div>

                        <div className="relative group">
                            <select aria-label="Subject" className="w-full bg-transparent border-b border-[#1f2937]/30 py-4 text-lg focus:outline-none focus:border-[#1f2937] transition-colors appearance-none cursor-pointer">
                                <option className="bg-[#f1ebd8]">Booking Inquiry</option>
                                <option className="bg-[#f1ebd8]">Press & Media</option>
                                <option className="bg-[#f1ebd8]">General Question</option>
                            </select>
                            <label className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest uppercase text-[#1f2937]/50">Subject</label>
                        </div>

                        <div className="relative group">
                            <textarea id="message" rows={4} required className="w-full bg-transparent border-b border-[#1f2937]/30 py-4 text-lg focus:outline-none focus:border-[#1f2937] transition-colors peer placeholder-transparent resize-none" placeholder="Message"></textarea>
                            <label htmlFor="message" className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest uppercase text-[#1f2937]/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-[#1f2937]/40 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-[10px] peer-focus:text-[#1f2937]">Message</label>
                        </div>

                        <button type="button" className="group self-start flex items-center space-x-4 mt-8">
                            <span className="text-xs font-bold tracking-widest uppercase">Send Message</span>
                            <div className="w-10 h-10 rounded-full border border-[#1f2937] flex items-center justify-center group-hover:bg-[#1f2937] group-hover:text-[#f1ebd8] transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </button>
                    </motion.form>
                </div>

                {/* Right Side: Contact Details */}
                <div
                    className={`w - full md: w - [40 %] p - 8 md: p - 16 flex flex - col justify - between transition - opacity duration - 500 ${hoveredSection && hoveredSection !== 'contact-info' ? 'opacity-30' : 'opacity-100'} `}
                    onMouseEnter={() => setHoveredSection('contact-info')}
                    onMouseLeave={() => setHoveredSection(null)}
                >
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col space-y-12"
                    >
                        <div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/50 mb-4 block">Headquarters</span>
                            <p className="font-serif text-2xl tracking-wide">
                                120 Fashion Avenue,<br />New York, NY 10012
                            </p>
                            <a href="#" className="text-xs font-bold mt-4 inline-block tracking-widest uppercase hover:opacity-60 transition-opacity">View on Map</a>
                        </div>

                        <div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/50 mb-4 block">Direct Contact</span>
                            <p className="font-serif text-xl tracking-wide mb-2">contact@pelateam.co</p>
                            <p className="font-serif text-xl tracking-wide">+1 (212) 555-0198</p>
                        </div>

                        <div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1f2937]/50 mb-4 block">Follow Us</span>
                            <div className="flex space-x-6 text-xs font-bold tracking-widest uppercase">
                                <a href="#" className="hover:opacity-60 transition-opacity">Instagram</a>
                                <a href="#" className="hover:opacity-60 transition-opacity">Twitter</a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
