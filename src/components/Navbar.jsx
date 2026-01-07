import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Button from './Button';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Products', hasDropdown: true },
        { name: 'Services', hasDropdown: true },
        { name: 'Resources', hasDropdown: true },
        { name: 'Home', hasDropdown: false },
        { name: 'About', hasDropdown: false },
    ];

    return (
        <nav className={cn(
            "fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-full px-6",
            isScrolled ? "top-2" : "top-16"
        )}>
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo Left */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center font-bold italic text-white flex-shrink-0">E</div>
                    <span className="font-inter font-black text-xl tracking-tighter text-white uppercase">Entrepedia</span>
                </div>

                {/* Center Navigation Pill */}
                <div className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-8 py-3 shadow-2xl">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={`#${link.name.toLowerCase()}`}
                            className="flex items-center gap-1 text-sm font-medium text-white/70 hover:text-white transition-colors"
                        >
                            {link.name}
                            {link.hasDropdown && <ChevronDown size={14} className="opacity-50" />}
                        </a>
                    ))}
                </div>

                {/* Action Right */}
                <div className="flex items-center gap-4">
                    <button className="hidden sm:block text-sm font-bold text-white/70 hover:text-white bg-white/5 backdrop-blur-md border border-white/10 px-6 py-2.5 rounded-full transition-all">
                        Sign in
                    </button>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 mt-4 bg-brand-card border border-white/10 rounded-3xl p-6 shadow-2xl animate-fade-in">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={`#${link.name.toLowerCase()}`}
                                className="text-lg font-medium text-white/70 hover:text-white"
                            >
                                {link.name}
                            </a>
                        ))}
                        <hr className="border-white/10 my-2" />
                        <Button variant="secondary" className="w-full">Sign In</Button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
