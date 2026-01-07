import React from 'react';

const TrustedBrands = () => {
    const brands = [
        "FORBES", "ENTREPRENEUR", "YAHOO", "PRODUCT HUNT", "FAST COMPANY", "TECHCRUNCH"
    ];

    return (
        <section className="py-20 bg-brand-dark/50 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-center text-xs font-black tracking-[0.3em] text-white/20 mb-12 uppercase">
                    Trusted by top creators from
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand) => (
                        <span key={brand} className="text-xl md:text-2xl font-black text-white tracking-tighter">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedBrands;
