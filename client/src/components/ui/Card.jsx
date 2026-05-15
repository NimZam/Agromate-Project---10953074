import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
    return (
        <div 
            className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${hover ? 'hover:shadow-md transition-shadow duration-300' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
