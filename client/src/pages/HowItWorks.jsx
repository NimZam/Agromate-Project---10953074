import React from 'react';
import { Camera, Cpu, Activity, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
    const steps = [
        {
            icon: Camera,
            title: 'Capture Image',
            desc: 'Use your phone to take a clear photo of the affected rice leaf. Ensure the lesions or spots are clearly visible and the lighting is good.',
            color: 'bg-blue-50 text-blue-600'
        },
        {
            icon: Cpu,
            title: 'AI Analysis',
            desc: 'Our advanced neural network, trained specifically on Sri Lankan rice crop datasets, analyzes the leaf patterns to identify the specific disease.',
            color: 'bg-purple-50 text-purple-600'
        },
        {
            icon: Activity,
            title: 'Instant Diagnosis',
            desc: 'Receive a detailed diagnosis within seconds. Our system identifies Bacterial Leaf Blight, Brown Spot, or Rice Blast with high confidence.',
            color: 'bg-green-50 text-green-600'
        },
        {
            icon: ShieldCheck,
            title: 'Actionable Advice',
            desc: 'Get expert treatment recommendations, including organic options and prevention strategies to save your harvest and improve future yields.',
            color: 'bg-orange-50 text-orange-600'
        }
    ];

    return (
        <div className="pt-24 pb-20 overflow-hidden">
            {/* Hero Section */}
            <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
                <div className="text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-extrabold text-accent mb-6">
                            Precision Farming with <span className="text-primary">AgroMate</span>
                        </h1>
                        <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                            Discover how our cutting-edge AI technology empowers Sri Lankan farmers to detect rice diseases early and maximize their harvest potential.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="bg-gray-50/50 py-24 mb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-500 group"
                            >
                                <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <step.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-accent mb-4">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deep Dive Section */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                            <img
                                src="/assets/images/how_it_works_hero.png"
                                alt="AI Analyzing Rice"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 hidden md:block max-w-[200px]">
                            <div className="flex items-center space-x-2 text-primary mb-2">
                                <Activity className="w-5 h-5" />
                                <span className="text-sm font-bold">98.2% Accuracy</span>
                            </div>
                            <p className="text-[10px] text-gray-400 font-medium">Verified by Department of Agriculture</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-accent mb-6 leading-tight">
                            Powered by Smart Technology
                        </h2>
                        <p className="text-gray-500 mb-8 italic">
                            AgroMate is more than a simple scanner. It understands how different rice diseases look.
                        </p>
                        <div className="space-y-6">
                            {[
                                'Specialized training for Bacterial Leaf Blight vs Nitrogen deficiency',
                                'Early-stage detection of Rice Blast (Paluva) symptoms',
                                'Context-aware diagnosis considering local weather and field history',
                                'Secure and private checking for fast results'
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start space-x-4">
                                    <div className="bg-primary/10 p-1.5 rounded-full mt-1">
                                        <ChevronRight className="w-3 h-3 text-primary" />
                                    </div>
                                    <p className="text-gray-600 font-medium">{item}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12">
                            <Link to="/login">
                                <Button size="lg" className="px-10">Try it Now</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowItWorks;
