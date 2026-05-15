import React from 'react';

const Badge = ({ children, variant = 'info', className = '' }) => {
    const variants = {
        success: 'bg-green-100 text-green-600',
        warning: 'bg-orange-100 text-orange-600',
        danger: 'bg-red-100 text-red-600',
        info: 'bg-blue-100 text-blue-600',
        gray: 'bg-gray-100 text-gray-600',
    };

    return (
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
