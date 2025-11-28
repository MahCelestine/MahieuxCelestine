import React from 'react';
import clsx from 'clsx';
export function SizePicker({ children, variant = 'primary', disabled = false , onClick}) {
        const base = 'py-2 rounded-md text-center transition-colors duration-200 text-lg box-border';
    const variants = {
        select: 'bg-red-600 text-white hover:border hover:border-gray-300 hover:bg-white hover:text-black w-[calc(25%-0.375rem)]',
        outstock: 'bg-gray-200 text-black w-[calc(25%-0.375rem)]',
        primary: 'text-black border border-gray-300 hover:bg-red-600 hover:text-white w-[calc(25%-0.375rem)]',
    };
    return (
        <button
        type='button'
            disabled={disabled}
            onClick={onClick}
            className={clsx(base, variants[variant] || variants.primary, disabled && 'opacity-50 cursor-not-allowed')}
        >
            {children}
        </button>
    );
}