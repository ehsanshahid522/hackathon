import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import Button from './Button';

const ProductCard = ({ image, title, category }) => {
    return (
        <div className="group bg-brand-card border border-white/5 rounded-2xl overflow-hidden hover:border-brand-red/30 transition-all duration-500 hover:-translate-y-1">
            <div className="aspect-[4/5] overflow-hidden relative">
                <img
                    src={image || `https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=500&fit=crop`}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/10">
                    {category || 'Product'}
                </div>
            </div>

            <div className="p-5 flex flex-col gap-4">
                <h3 className="text-white font-bold leading-snug group-hover:text-brand-red transition-colors line-clamp-2">
                    {title || "Digital Product Masterclass Bundle"}
                </h3>

                <div className="flex gap-2 pt-2">
                    <Button variant="secondary" className="flex-1 px-0 py-2 text-xs flex items-center justify-center gap-2">
                        <ExternalLink size={12} />
                        Open
                    </Button>
                    <Button variant="primary" className="flex-1 px-0 py-2 text-xs flex items-center justify-center gap-2">
                        <Download size={12} />
                        Download
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
