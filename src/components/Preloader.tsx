import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        // Only run on the client
        const hasSeenPreloader = sessionStorage.getItem('hasSeenPreloader');

        if (!hasSeenPreloader) {
            setShouldRender(true);

            // Artificial delay to show the beautiful preloader animation
            const timer = setTimeout(() => {
                setIsLoading(false);
                sessionStorage.setItem('hasSeenPreloader', 'true');
            }, 3500);

            return () => clearTimeout(timer);
        } else {
            // Already seen in this session, don't render at all
            setShouldRender(false);
            setIsLoading(false);
        }
    }, []);

    if (!shouldRender) return null;

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#f1ebd8]"
                >
                    <div className="flex flex-col items-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative w-24 h-24 mb-6"
                        >
                            <svg viewBox="0 0 100 100" className="w-full h-full">
                                {/* Infinity aesthetic loop */}
                                <motion.path
                                    d="M 25,50 C 25,35 40,35 50,50 C 60,65 75,65 75,50 C 75,35 60,35 50,50 C 40,65 25,65 25,50 Z"
                                    fill="none"
                                    stroke="#1f2937"
                                    strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
                                />
                            </svg>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="overflow-hidden"
                        >
                            <span className="font-serif text-2xl tracking-[0.3em] text-[#1f2937] uppercase">
                                Loading
                            </span>
                        </motion.div>

                        <motion.div
                            className="w-48 h-[1px] bg-[#1f2937]/20 mt-8 overflow-hidden relative"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            <motion.div
                                className="absolute top-0 left-0 bottom-0 bg-[#1f2937]"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2.5, ease: "easeInOut" }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
