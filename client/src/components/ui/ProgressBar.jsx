import React from 'react';

const ProgressBar = ({ value, color = 'primary', size = 'md' }) => {
    const colors = {
        primary: 'bg-primary',
        warning: 'bg-warning',
        danger: 'bg-danger',
        success: 'bg-green-500',
    };

    const sizes = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
    };

    return (
        <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${sizes[size]}`}>
            <div
                className={`h-full transition-all duration-500 ${colors[color]}`}
                style={{ width: `${value}%` }}
            />
        </div>
    );
};

export default ProgressBar;
