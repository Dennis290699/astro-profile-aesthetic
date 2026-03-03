import React from 'react';

export default function BackgroundElements() {
    return (
        <>
            {/* Cinematic Watercolor Wallpaper Backdrop */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {/* 1. Base Wallpaper Pattern */}
                <div
                    className="absolute inset-0 opacity-60 mix-blend-multiply transition-opacity duration-1000 bg-[url('/images/fondo.jpg')] bg-cover bg-center bg-no-repeat"
                />

                {/* 2. Cinematic Vignette (Darkened Edges) */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(31,41,55,0.15)_100%)] mix-blend-multiply" />

                {/* 3. Subtle Film Grain / Editorial Noise Texture */}
                <div
                    className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                    style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }}
                />
            </div>

            {/* Global Decorative Sparkles (Stars) matching reference */}
            <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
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
        </>
    );
}
