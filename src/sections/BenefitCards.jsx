import React from 'react';
import { Star, ShieldCheck, TrendingUp, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BenefitCards = () => {
    const benefits = [
        {
            title: "Build your authority",
            icon: <Star size={40} className="text-gray-700 fill-gray-700" />,
            delay: 0.1
        },
        {
            title: "Increase trust in your brand",
            icon: <ShieldCheck size={40} className="text-gray-700 fill-gray-700" />,
            delay: 0.2
        },
        {
            title: "Sell as your own product",
            icon: <TrendingUp size={40} className="text-gray-700" strokeWidth={3} />,
            delay: 0.3
        },
        {
            title: "Expand product portfolio",
            icon: <Briefcase size={40} className="text-gray-700 fill-gray-700" />,
            delay: 0.4
        },
    ];

    return (
        <section className="bg-white py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Cards Wrapper */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-16">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: benefit.delay, ease: "easeOut" }}
                            className="bg-white border border-gray-100 rounded-[32px] p-10 flex flex-col items-center text-center gap-6 shadow-sm hover:shadow-xl transition-shadow cursor-default group"
                        >
                            <div className="mb-2 group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black text-gray-800 leading-tight max-w-[180px]">
                                {benefit.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-brand-red text-white px-8 py-4 rounded-full flex items-center gap-4 text-xl font-black shadow-xl shadow-brand-red/20 hover:scale-105 active:scale-95 transition-all group"
                >
                    <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
                        <ChevronRight size={24} strokeWidth={3} />
                    </div>
                    Explore Master Library
                </motion.button>
            </div>
        </section>
    );
};

export default BenefitCards;
