import React from 'react';

const TopBanner = () => {
    return (
        <div className="bg-brand-red w-full py-2.5 px-4 flex items-center justify-center gap-4 text-white text-xs md:text-sm font-bold z-[60] relative border-b border-white/10">
            <div className="bg-brand-dark rounded-full px-4 py-1 text-[10px] md:text-xs flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer">
                Kickstart 2026 🔥
            </div>
            <div className="flex items-center gap-2 opacity-90 tracking-wide">
                <span>Save 70% on All Products</span>
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            </div>
        </div>
    );
};

export default TopBanner;
