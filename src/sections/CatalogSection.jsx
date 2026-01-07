import React from 'react';
import {
    Home,
    Flame,
    Lightbulb,
    Bookmark,
    Tag,
    BookOpen,
    Layers,
    FileText,
    Type,
    Calculator,
    Search,
    Filter,
    Download,
    ExternalLink,
    ChevronDown,
    X
} from 'lucide-react';

const CatalogSection = () => {
    const sidebarItems = [
        {
            group: "MASTER LIBRARY", items: [
                { name: "Home", icon: <Home size={18} />, active: true },
                { name: "Popular", icon: <Flame size={18} /> },
                { name: "Product Requests", icon: <Lightbulb size={18} /> },
                { name: "Saved", icon: <Bookmark size={18} /> },
            ]
        },
        {
            group: "RESOURCES", items: [
                { name: "Special Deals", icon: <Tag size={18} />, isNew: true },
                { name: "Digital Product University", icon: <BookOpen size={18} /> },
                { name: "Product Mockups", icon: <Layers size={18} /> },
                { name: "Book Covers", icon: <FileText size={18} />, isNew: true },
            ]
        },
        {
            group: "TOOLS", items: [
                { name: "PDF Rebrander", icon: <FileText size={18} /> },
                { name: "Product Descriptions", icon: <Type size={18} /> },
                { name: "Product Ideas", icon: <Lightbulb size={18} /> },
                { name: "Book Title Generator", icon: <Type size={18} /> },
                { name: "Revenue Calculator", icon: <Calculator size={18} /> },
            ]
        }
    ];

    const products = [
        { title: "The Flywheel Model", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400", type: "Book" },
        { title: "The Psychology of 5-Star Google Reviews", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400", type: "Book" },
        { title: "Streamline with the 5S Methodology", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400", type: "Book" },
        { title: "Dark Psychology Awareness", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=400", type: "Book" },
        { title: "The Psychology of Selling", image: "https://images.unsplash.com/photo-1532012197367-6849fd11b29d?auto=format&fit=crop&q=80&w=400", type: "Book" },
        { title: "Organic Social Media Growth", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400", type: "Book" },
    ];

    return (
        <section className="bg-white py-10 px-6">
            <div className="max-w-[1400px] mx-auto bg-[#111] rounded-[32px] overflow-hidden flex min-h-[800px] shadow-2xl border border-white/5">

                {/* Sidebar */}
                <aside className="w-64 bg-[#0a0a0a] border-r border-white/5 p-6 hidden lg:flex flex-col gap-8">
                    <div className="flex items-center gap-3 px-2 mb-4">
                        <div className="w-6 h-6 bg-brand-red rounded flex items-center justify-center font-bold text-white text-xs italic">E</div>
                        <span className="font-black text-white text-lg tracking-tighter">ENTREPEDIA</span>
                    </div>

                    <div className="flex flex-col gap-8">
                        {sidebarItems.map((group, i) => (
                            <div key={i}>
                                <h3 className="text-[10px] font-black text-white/30 tracking-[0.2em] mb-4 px-2 uppercase">{group.group}</h3>
                                <div className="flex flex-col gap-1">
                                    {group.items.map((item, j) => (
                                        <button
                                            key={j}
                                            className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl transition-all font-bold text-sm ${item.active ? 'bg-white/5 text-white ring-1 ring-white/10' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                {item.name}
                                            </div>
                                            {item.isNew && (
                                                <span className="bg-[#eba02c] text-[#111] text-[8px] font-black px-1.5 py-0.5 rounded uppercase">NEW</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 bg-[#1a1a1a] flex flex-col">
                    {/* Top Bar / Filters */}
                    <div className="p-6 border-b border-white/5 bg-[#111] flex flex-wrap items-center gap-4">
                        <div className="flex-1 flex items-center gap-4">
                            <button className="flex items-center gap-2 bg-[#1a1a1a] border border-white/5 px-4 py-2 rounded-lg text-white/50 text-sm font-bold hover:text-white transition-all">
                                Filter by tags
                                <ChevronDown size={14} />
                            </button>
                            <button className="flex items-center gap-2 bg-[#1a1a1a] border border-white/5 px-4 py-2 rounded-lg text-white/50 text-sm font-bold hover:text-white transition-all">
                                1 item selected
                                <ChevronDown size={14} />
                            </button>
                        </div>

                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full bg-[#1a1a1a] border border-white/5 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-white/10 transition-all font-medium"
                            />
                        </div>
                    </div>

                    {/* Active Tags */}
                    <div className="px-6 py-4 flex items-center gap-4 border-b border-white/5">
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-white text-xs font-bold">
                            <BookOpen size={14} />
                            Book
                            <X size={12} className="cursor-pointer hover:text-brand-red ml-1" />
                        </div>
                        <button className="text-white/30 text-xs font-bold hover:text-white transition-all underline underline-offset-4">
                            Clear all
                        </button>
                    </div>

                    {/* Grid */}
                    <div className="p-6 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {products.map((product, i) => (
                                <div key={i} className="bg-[#111] rounded-2xl border border-white/5 overflow-hidden group hover:border-white/10 transition-all shadow-lg hover:shadow-2xl">
                                    {/* Image Container */}
                                    <div className="aspect-[16/10] relative bg-[#1a1a1a] overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                            <BookOpen size={16} className="text-gray-900" />
                                        </div>
                                        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                                            <Bookmark size={16} />
                                        </button>
                                    </div>

                                    {/* Info */}
                                    <div className="p-6">
                                        <h4 className="text-white font-bold mb-6 text-sm line-clamp-2 h-10">{product.title}</h4>
                                        <div className="flex items-center gap-2">
                                            <button className="flex-1 bg-white hover:bg-gray-100 text-gray-900 font-black py-2.5 rounded-lg text-sm transition-all shadow-lg active:scale-95">Open</button>
                                            <button className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-all">
                                                <Download size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CatalogSection;
