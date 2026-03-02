import React from 'react';
import { Infinity } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1f2937]/20">
            {/* Logo */}
            <div className="flex items-center">
                {/* We use an infinity icon to map the logo on the top left */}
                <Infinity strokeWidth={1} className="w-10 h-10 text-[#1f2937]" />
            </div>

            {/* Links */}
            <div className="hidden md:flex space-x-12 text-xs font-semibold tracking-widest uppercase">
                <a href="#" className="hover:opacity-70 transition-opacity">News</a>
                <a href="#" className="hover:opacity-70 transition-opacity">About</a>
                <a href="#" className="hover:opacity-70 transition-opacity">Contact</a>
                <a href="#" className="hover:opacity-70 transition-opacity">Support</a>
            </div>
        </nav>
    );
}
