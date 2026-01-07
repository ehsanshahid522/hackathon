import React from 'react';

const ProductPromoSection = () => {
    return (
        <section className="bg-white pt-10 pb-20 md:pb-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
                <div className="inline-block bg-brand-red text-white text-[10px] md:text-xs font-black px-4 md:px-6 py-2 md:py-2.5 rounded-full uppercase tracking-widest shadow-lg shadow-brand-red/20 mb-8 md:mb-12 cursor-pointer hover:scale-105 transition-transform">
                    Discover Master Library
                </div>

                <h2 className="text-4xl md:text-7xl lg:text-[100px] font-black text-gray-900 leading-[1.1] md:leading-[0.95] tracking-tighter max-w-5xl mx-auto">
                    Sell or use market-ready <br className="hidden md:block" />
                    <span className="text-brand-red italic">products under your name</span>
                </h2>
            </div>
        </section>
    );
};

export default ProductPromoSection;
