import React, { useEffect } from 'react';
import { Shield, Eye, Lock, Globe, FileText, LayoutGrid } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';

const CookiePolicy = () => {
    useEffect(() => {
        document.title = "Cookie Policy | AgroMate AI";
    }, []);

    return (
        <div className="pt-32 pb-16 bg-secondary min-h-screen animate-fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="p-10 lg:p-16 border-white shadow-xl rounded-[40px]">
                    <div className="mb-12">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block underline decoration-accent/10">Cookie Usage</span>
                        <h1 className="text-4xl font-extrabold text-accent mb-6 leading-tight">Cookie <span className="text-primary">Policy</span></h1>
                        <p className="text-sm text-gray-400 font-medium italic">Revised: March 20, 2024</p>
                    </div>

                    <div className="prose prose-sm prose-accent lg:prose-base max-w-none text-gray-500 space-y-8 leading-relaxed">
                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><LayoutGrid className="w-4 h-4 text-primary" /></span>
                                1. What are Cookies?
                            </h2>
                            <p>
                                Cookies are small text files stored on your device that help us provide a smoother user experience. They allow AgroMate to remember your preferences and keep you logged in across sessions.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Lock className="w-4 h-4 text-primary" /></span>
                                2. Types of Cookies We Use
                            </h2>
                            <ul className="list-disc pl-6 space-y-4 mt-4 ml-4">
                                <li><strong>Essential Cookies:</strong> Required for the basic functionality of the app, such as authentication and navigation.</li>
                                <li><strong>Functionality Cookies:</strong> Allow us to remember choices you make (like your language preference).</li>
                                <li><strong>Analytical Cookies:</strong> Help us understand how users interact with our platform to improve accuracy and speed.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Eye className="w-4 h-4 text-primary" /></span>
                                3. How to Manage Cookies
                            </h2>
                            <p>
                                You can control and manage cookies through your browser settings. Most browsers allow you to block or delete cookies, but doing so may affect the functionality of AgroMate (e.g., you may need to log in frequently).
                            </p>
                        </section>

                        <section className="bg-secondary/50 p-8 rounded-3xl border border-primary/20 mt-12">
                            <h3 className="text-lg font-bold text-accent mb-4 italic">Strictly Non-Intrusive</h3>
                            <p className="text-sm leading-relaxed mb-4">We do not use tracking cookies for third-party advertising or profiling. Our goal is strictly agricultural efficiency.</p>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest italic leading-tight underline decoration-primary/20">Certified Safe & Transparent</p>
                        </section>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default CookiePolicy;
