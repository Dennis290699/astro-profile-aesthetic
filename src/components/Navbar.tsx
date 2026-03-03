import React from 'react';
import { Infinity } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-6 border-b border-[#1f2937]/20">
            {/* Logo */}
            <div className="flex items-center">
                <a href="/">
                    {/* We use an infinity icon to map the logo on the top left */}
                    <Infinity strokeWidth={1} className="w-10 h-10 text-[#1f2937] hover:opacity-70 transition-opacity" />
                </a>
            </div>

            {/* Links */}
            <div className="hidden md:flex space-x-12 text-xs font-semibold tracking-widest uppercase">
                <a href="/news" className="hover:opacity-70 transition-opacity">News</a>
                <a href="/about" className="hover:opacity-70 transition-opacity">About</a>
                <a href="/contact" className="hover:opacity-70 transition-opacity">Contact</a>
                <a href="/support" className="hover:opacity-70 transition-opacity">Support</a>
            </div>
        </nav>
    );
}
