import React, { useEffect } from 'react';
import { Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';

const PrivacyPolicy = () => {
    useEffect(() => {
        document.title = "Privacy Policy | AgroMate AI";
    }, []);

    return (
        <div className="pt-32 pb-16 bg-secondary min-h-screen animate-fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="p-10 lg:p-16 border-white shadow-xl rounded-[40px]">
                    <div className="mb-12">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Legal Documents</span>
                        <h1 className="text-4xl font-extrabold text-accent mb-6 leading-tight">Privacy Policy</h1>
                        <p className="text-sm text-gray-400 font-medium italic">Last Updated: March 20, 2024</p>
                    </div>

                    <div className="prose prose-sm prose-accent lg:prose-base max-w-none text-gray-500 space-y-8 leading-relaxed">
                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Shield className="w-4 h-4 text-primary" /></span>
                                1. Our Commitment to Privacy
                            </h2>
                            <p>
                                At AgroMate, we take your privacy seriously. This policy explains how we collect, use, and protect your information when you use our agricultural AI diagnosis platform. We are dedicated to ensuring that your data remains yours and is used solely to improve our services and your farming outcomes.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Eye className="w-4 h-4 text-primary" /></span>
                                2. Information We Collect
                            </h2>
                            <p>We collect the following types of information:</p>
                            <ul className="list-disc pl-6 space-y-2 mt-4 ml-4">
                                <li><strong>Personal Data:</strong> Name, email address, and location details provided during registration.</li>
                                <li><strong>Agricultural Data:</strong> Images of rice crops uploaded for diagnosis, and related metadata.</li>
                                <li><strong>Usage Data:</strong> Information on how you interact with the platform, including frequency of use and technical logs.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Lock className="w-4 h-4 text-primary" /></span>
                                3. How We Use Information
                            </h2>
                            <p>Your information is used to:</p>
                            <ul className="list-disc pl-6 space-y-2 mt-4 ml-4">
                                <li>Provide accurate disease diagnosis using our AI models.</li>
                                <li>Maintain your history records for seasonal monitoring.</li>
                                <li>Improve the accuracy of our detection algorithms through anonymized data analysis.</li>
                                <li>Send weekly crop intelligence and disease alerts if you have subscribed.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><FileText className="w-4 h-4 text-primary" /></span>
                                4. Data Sharing and Disclosure
                            </h2>
                            <p>
                                <strong>We do not sell your personal data.</strong> Information may be shared with our scientific partners (like university researchers) only in an anonymized format to advance agricultural science.
                            </p>
                        </section>

                        <section className="bg-secondary/50 p-8 rounded-3xl border border-primary/10">
                            <h3 className="text-lg font-bold text-accent mb-4 italic">Questions about your data?</h3>
                            <p className="text-sm mb-6">You have the right to request access, correction, or deletion of your personal data at any time.</p>
                            <p className="text-sm font-bold text-primary">Email: privacy@agromate.lk</p>
                        </section>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
