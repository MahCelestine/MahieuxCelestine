import React from 'react';
import clsx from 'clsx';
export function Colorpicker({children, color='#e7000b', variant = 'primary', disabled = false, className, ...props}) {
    const base = 'w-10 h-10 rounded-full mr-4';
    const variants = {
        primary: 'border border-border',
        select: 'outline-gray-800/50 outline-2 outline-offset-2',
    };
    return (
        <button
            disabled={disabled}
            className={clsx(base, variants[variant], disabled && 'opacity-50 cursor-not-allowed', className)}
            style={{backgroundColor: color}}
            {...props}
        >
            {children}
        </button>
    );
}