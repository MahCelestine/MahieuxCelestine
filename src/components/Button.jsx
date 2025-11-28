import React from 'react';
import clsx from 'clsx';
export function Button({ children, variant = 'primary', disabled = false }) {
    const base = 'py-2 rounded-md text-center transition-colors duration-200 text-lg';
    const variants = {
        primary: 'bg-red-600 text-white hover:border hover:border-gray-200 hover:bg-white hover:text-black px-3 ',
        outline: 'text-black border border-gray-200 hover:bg-red-600 hover:text-white px-3',
        panier: 'w-full bg-red-600 text-white hover:text-black hover:bg-white hover:border hover:border-gray-200 font-mono py-3'
    };
    return (
        <button
            disabled={disabled}
            className={clsx(base, variants[variant], disabled && 'opacity-50 cursor-not-allowed')}
        >
            {children}
        </button>
    );
}