import React from 'react';
import { Search, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    const books = [
        { title: "Mindfulness for Creators", color: "bg-white", text: "text-gray-900" },
        { title: "Password Manager Setup", color: "bg-red-600", text: "text-white" },
        { title: "Interview Success Blueprint", color: "bg-gray-900", text: "text-white" },
        { title: "Atomic Execution", color: "bg-blue-500", text: "text-white" },
        { title: "Flywheel Model", color: "bg-black", text: "text-white" },
        { title: "Psychology of Selling", color: "bg-white", text: "text-gray-900" },
        { title: "Direct Selling Blueprint", color: "bg-gray-900", text: "text-white" },
    ];

    const scrollBooks = [...books, ...books, ...books];

    return (
        <section className="relative pt-24 pb-0 px-4 md:px-6 overflow-hidden min-h-screen flex flex-col items-center bg-brand-dark">
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-12 md:mt-20">
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-8 md:mb-10">
                    <div className="flex items-center gap-2 md:gap-3 text-white font-bold tracking-tight text-sm md:text-base">
                        <CheckCircle2 className="text-brand-red fill-brand-red/20 w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
                        Pre-Made Products
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 text-white font-bold tracking-tight opacity-90 text-sm md:text-base">
                        <CheckCircle2 className="text-brand-red fill-brand-red/20 w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
                        Fully Custom Creation
                    </div>
                </div>

                <div className="w-full max-w-3xl relative group mb-6">
                    <input
                        type="text"
                        placeholder="Find your next winning products"
                        className="w-full bg-white text-gray-900 text-base md:text-xl px-6 md:px-8 py-4 md:py-6 rounded-full outline-none shadow-2xl focus:ring-4 focus:ring-brand-red/20 transition-all placeholder:text-gray-400 font-medium"
                    />
                    <button className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-brand-red rounded-full flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-lg">
                        <Search className="w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
                    </button>
                </div>

                <p className="text-brand-muted text-[10px] md:text-sm font-bold italic opacity-40 uppercase tracking-[0.2em] mb-12 md:mb-20 px-4">
                    Browse 1000+ resources
                </p>

                <div className="mb-16 md:mb-24 px-4">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[130px] font-inter font-black text-white leading-[1.1] md:leading-[0.9] tracking-tighter mb-6 md:mb-10">
                        Done-for-You <br className="hidden sm:block" />
                        Infoproducts <br className="hidden sm:block" />
                        <span className="text-brand-red">to Grow Your Business</span>
                    </h1>
                    <p className="text-base md:text-xl text-brand-muted max-w-2xl mx-auto leading-snug font-medium opacity-80">
                        You can instantly have your own ebooks, courses, and more to sell or plug into your offers. Without high investments or months of creation.
                    </p>
                </div>
            </div>

            <div className="relative w-full overflow-hidden mt-auto pb-10">
                <motion.div
                    className="flex gap-4 md:gap-6 w-max"
                    animate={{ x: [0, -2000] }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {scrollBooks.map((book, i) => (
                        <div
                            key={i}
                            className={`w-40 md:w-64 aspect-[3/4] rounded-xl shadow-2xl flex flex-col p-4 md:p-6 transition-transform hover:-translate-y-4 cursor-pointer relative overflow-hidden group border border-white/5 ${book.color}`}
                        >
                            <div className={`text-lg md:text-2xl font-black leading-tight ${book.text}`}>
                                {book.title}
                            </div>
                            <div className="mt-auto">
                                <div className={`w-full h-px mb-4 opacity-20 ${book.text === 'text-white' ? 'bg-white' : 'bg-black'}`} />
                                <div className={`flex items-center gap-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest ${book.text}`}>
                                    <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${book.text === 'text-white' ? 'bg-white' : 'bg-black'}`} />
                                    Blueprint
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
                        </div>
                    ))}
                </motion.div>

                <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-brand-dark to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-brand-dark to-transparent z-10" />
            </div>
        </section>
    );
};

export default Hero;
