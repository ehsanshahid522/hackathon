import React from 'react';
import { cn } from '../utils/cn';

const Button = ({
    children,
    variant = 'primary',
    className,
    ...props
}) => {
    const variants = {
        primary: 'bg-brand-red text-white hover:bg-red-700 transition-all duration-300',
        secondary: 'bg-transparent border border-white/20 text-white hover:bg-white/10 transition-all duration-300',
        ghost: 'bg-transparent text-white/70 hover:text-white transition-all duration-300',
    };

    return (
        <button
            className={cn(
                'px-6 py-2 rounded-full font-medium active:scale-95 text-sm',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
