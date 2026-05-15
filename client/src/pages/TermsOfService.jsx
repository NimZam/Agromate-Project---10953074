import React, { useEffect } from 'react';
import { Shield, FileText, Download, Microscope, Globe, FileCheck } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';

const TermsOfService = () => {
    useEffect(() => {
        document.title = "Terms of Service | AgroMate AI";
    }, []);

    return (
        <div className="pt-32 pb-16 bg-secondary min-h-screen animate-fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="p-10 lg:p-16 border-white shadow-xl rounded-[40px]">
                    <div className="mb-12">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block underline decoration-accent/10">Terms of Service</span>
                        <h1 className="text-4xl font-extrabold text-accent mb-6">Terms & <span className="text-primary">Conditions</span></h1>
                        <p className="text-sm text-gray-400 font-medium italic">Effective Date: March 20, 2024</p>
                    </div>

                    <div className="prose prose-sm prose-accent lg:prose-base max-w-none text-gray-500 space-y-8 leading-relaxed">
                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><FileCheck className="w-4 h-4 text-primary" /></span>
                                1. Acceptance of Terms
                            </h2>
                            <p>
                                By accessing or using the AgroMate application, you agree to be bound by these terms. If you do not agree, please do not use our services.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Microscope className="w-4 h-4 text-primary" /></span>
                                2. Service Scope
                            </h2>
                            <p>
                                AgroMate provides AI-based diagnosis for rice diseases. **Important:** While our models are 98% accurate, the service is provided "as is" and should be used as a supplementary tool alongside expert agricultural advice.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Download className="w-4 h-4 text-primary" /></span>
                                3. User Conduct
                            </h2>
                            <p>Users agree to:</p>
                            <ul className="list-disc pl-6 space-y-2 mt-4 ml-4">
                                <li>Provide accurate information during registration.</li>
                                <li>Not attempt to reverse engineer the AI models or the platform.</li>
                                <li>Use the platform only for agricultural purposes in Sri Lanka.</li>
                                <li>Not upload malicious code or harmful imagery.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-accent mb-4 flex items-center">
                                <span className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center mr-3"><Globe className="w-4 h-4 text-primary" /></span>
                                4. Limitation of Liability
                            </h2>
                            <p>
                                AgroMate AI Project and its partners shall not be held liable for any crop loss or financial damages resulting from reliance on the AI diagnosis. We recommend consulting a local agricultural officer for critical decisions.
                            </p>
                        </section>

                        <div className="bg-primary/10 p-10 rounded-[32px] border border-primary/20">
                            <SectionHeading tag="Agreement">Conclusion</SectionHeading>
                            <p className="text-sm font-medium mb-6">These terms are governed by the laws of Sri Lanka. Any disputes will be settled in the courts of Peradeniya or Colombo.</p>
                            <p className="text-sm font-bold text-accent italic">"Growing Together, Responsibly."</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default TermsOfService;
