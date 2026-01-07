import React from 'react';
import { Youtube, Linkedin, Twitter, MessageCircle } from 'lucide-react';

const Footer = () => {
    const footerLinks = [
        {
            title: "Free Resources",
            links: ["AI Tools", "Growth Guides", "Free Ebooks", "Community"]
        },
        {
            title: "Products",
            links: ["Master Library", "DFY Bundles", "Private Label", "Content Kits"]
        },
        {
            title: "Legal",
            links: ["Privacy Policy", "Terms of Service", "Refund Policy", "Contact"]
        }
    ];

    return (
        <footer className="bg-brand-dark border-t border-white/5 pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                {/* Brand Info */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center font-bold italic text-white">E</div>
                        <span className="font-inter font-bold text-xl tracking-tight">Entrepedia</span>
                    </div>
                    <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
                        Empowering 20,000+ creators with done-for-you digital products to scale their businesses.
                    </p>
                </div>

                {/* Link Columns */}
                {footerLinks.map((col) => (
                    <div key={col.title}>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">{col.title}</h4>
                        <ul className="flex flex-col gap-4">
                            {col.links.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-brand-muted hover:text-white transition-colors text-sm">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {/* Socials */}
                <div>
                    <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Follow Us</h4>
                    <div className="flex gap-4">
                        {[Youtube, Linkedin, Twitter].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-muted hover:text-white hover:border-white/30 transition-all">
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-brand-muted text-xs">
                    © {new Date().getFullYear()} Entrepedia. All rights reserved.
                </p>
                <div className="flex gap-8">
                    <a href="#" className="text-brand-muted hover:text-white text-xs transition-colors">English (US)</a>
                    <a href="#" className="text-brand-muted hover:text-white text-xs transition-colors">United States</a>
                </div>
            </div>

            {/* Chat Widget FAB */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-brand-red rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-40">
                <MessageCircle size={24} />
            </button>
        </footer>
    );
};

export default Footer;
