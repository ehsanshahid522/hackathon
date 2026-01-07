import React from 'react';

const BrandsMarquee = () => {
    const logos = [
        { name: "UPLEVEL MARKETER", type: "text" },
        { name: "hevi", type: "text" },
        { name: "ACU-ELLIGENT", type: "text" },
        { name: "CPHERE", type: "text" },
        { name: "CEC Mastermind", type: "text" },
    ];

    return (
        <section className="bg-white py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <p className="text-center text-[10px] md:text-xs font-black tracking-[0.3em] text-gray-400 mb-12 uppercase">
                    Trusted by top brands and individuals worldwide
                </p>
                <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 hover:opacity-100 transition-opacity duration-500">
                    {logos.map((logo, i) => (
                        <div key={i} className="text-2xl md:text-4xl font-black text-gray-900 tracking-tighter flex items-center gap-2">
                            {logo.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandsMarquee;
