import React from 'react';
import { Leaf } from 'lucide-react';

const Logo = ({ className = '', iconSize = 'w-6 h-6', textSize = 'text-2xl' }) => {
    return (
        <div className={`flex items-center space-x-2 ${className}`}>
            <div className="bg-primary p-2 rounded-lg">
                <Leaf className={`${iconSize} text-white`} />
            </div>
            <span className={`${textSize} font-bold text-accent`}>AgroMate</span>
        </div>
    );
};

export default Logo;
