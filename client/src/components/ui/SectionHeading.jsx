import React from 'react';

const SectionHeading = ({ children, className = '', centered = false, tag = '' }) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
            {tag && (
                <span className="text-primary font-bold uppercase tracking-widest text-[10px] mb-4 block animate-fade-in">
                    {tag}
                </span>
            )}
            <h2 className="text-3xl lg:text-4xl font-extrabold text-accent leading-tight">
                {children}
            </h2>
        </div>
    );
};

export default SectionHeading;
