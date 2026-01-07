import React from 'react';

const FeaturesGrid = () => {
    const Card = ({ title, description, variant = 'light', isTall = false }) => {
        const styles = {
            light: "bg-[#F5F5F5] text-gray-900 border border-transparent",
            red: "bg-brand-red text-white shadow-2xl shadow-brand-red/20 overflow-hidden",
            dark: "bg-[#1A1A1A] text-white overflow-hidden"
        };

        return (
            <div className={`p-8 md:p-10 rounded-[30px] md:rounded-[40px] flex flex-col ${isTall ? 'lg:h-[600px] h-auto' : 'h-auto lg:h-[280px]'} ${styles[variant]} transition-all hover:scale-[1.02] cursor-default relative mb-6 lg:mb-0`}>
                <div className="flex flex-col gap-3 md:gap-4">
                    <h3 className={`text-3xl md:text-4xl font-black leading-tight tracking-tighter`}>{title}</h3>
                    <p className={`text-base md:text-lg font-medium opacity-60 leading-relaxed max-w-full md:max-w-[240px]`}>{description}</p>
                </div>

                {variant === 'red' && isTall && (
                    <div className="mt-8 md:mt-auto -mb-10 -mx-10 opacity-30 hidden lg:block">
                        <svg viewBox="0 0 400 200" className="w-full">
                            <path d="M0 100 Q100 50 200 100 T400 100 v100 H0 Z" fill="currentColor" opacity="0.5" />
                        </svg>
                    </div>
                )}

                {variant === 'dark' && isTall && (
                    <div className="mt-8 md:mt-12 group-hover:scale-110 transition-transform flex justify-center hidden lg:flex">
                        <div className="relative w-32 h-32 md:w-48 md:h-48">
                            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                            <div className="relative transform -rotate-12 translate-y-4">
                                <div className="w-32 h-44 md:w-40 md:h-52 bg-gradient-to-br from-gray-800 to-black rounded-lg shadow-2xl border border-white/10 flex flex-col p-4">
                                    <div className="w-8 h-1 bg-white/20 rounded-full mb-2" />
                                    <div className="w-12 h-1 bg-white/20 rounded-full mb-8" />
                                    <div className="mt-auto flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-white/20" />
                                        <div className="w-10 h-1 bg-white/20 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <section className="bg-white py-20 md:py-32 px-4 md:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
                <div className="flex flex-col gap-4 md:gap-6">
                    <Card
                        title="Demanded Content"
                        description="Best-selling topics that people really buy. Based on market research."
                    />
                    <Card
                        title="Constantly Updated"
                        description="We add 20 new products every week to meet the latest trends."
                    />
                </div>

                <Card
                    title="Private Label Rights"
                    description="Fully rebrand, edit, and use as you want. Without any restrictions."
                    variant="red"
                    isTall={true}
                />

                <Card
                    title="1000+"
                    description="Digital Products. Almost unlimited selection of content."
                    variant="dark"
                    isTall={true}
                />

                <div className="flex flex-col gap-4 md:gap-6">
                    <Card
                        title="15 Media Formats"
                        description="Ebooks, Courses, Audios, Templates, Prompts, Notion Systems + more."
                    />
                    <Card
                        title="Created by Experts"
                        description="Each product is made in-house by our team. World-class standards."
                    />
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
