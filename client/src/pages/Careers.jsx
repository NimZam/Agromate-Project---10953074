import React, { useEffect } from 'react';
import { Users, Code, Microscope, HeartPulse, Briefcase, ChevronRight, Globe, Award, Leaf } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

const Careers = () => {
    useEffect(() => {
        document.title = "Join Our Mission | Careers at AgroMate";
    }, []);

    const openings = [
        {
            title: "Senior AI Engineer (Computer Vision)",
            location: "Colombo / Remote",
            type: "Full-Time",
            category: "Engineering",
            description: "Work on optimizing our disease detection models for edge devices and low-bandwidth environments."
        },
        {
            title: "Plant Pathologist - Rice Specialist",
            location: "Peradeniya Research Hub",
            type: "Full-Time",
            category: "Science",
            description: "Lead the validation of new disease identifiers and work directly with field data collection teams."
        },
        {
            title: "Farmer Outreach Coordinator",
            location: "North Central Province",
            type: "Part-Time / Field",
            category: "Operations",
            description: "Engage with local farming communities to provide training and gather feedback on the platform."
        }
    ];

    return (
        <div className="pt-24 pb-16 bg-secondary animate-fade-in">
            {/* Legend Hero */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block underline decoration-accent/10">Working at AgroMate</span>
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-accent mb-6 leading-tight">
                        Grow Your Potential, <br /><span className="text-primary">Protect Our Harvest</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Join a team of mission-driven innovators building the future of Sri Lankan agriculture. We’re looking for brilliant minds with a heart for the farmer.
                    </p>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 text-center">
                        {[
                            { icon: HeartPulse, title: 'Impactful Mission', text: 'Touch the lives of millions of farmers every single day.' },
                            { icon: Microscope, title: 'Cutting-Edge AI', text: 'Work with state-of-the-art vision models and datasets.' },
                            { icon: Globe, title: 'Remote-First', text: 'Flexible working options for Colombo-based or remote talent.' },
                            { icon: Award, title: 'Equity & Growth', text: 'Be an early stakeholder in the most promising AgriTech startup.' }
                        ].map((benefit, idx) => (
                            <div key={idx} className="p-8 bg-white/50 rounded-2xl border border-white hover:border-primary/20 transition-all">
                                <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                                    <benefit.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h4 className="text-lg font-bold text-accent mb-2">{benefit.title}</h4>
                                <p className="text-sm text-gray-400 font-medium leading-relaxed">{benefit.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Openings */}
            <section className="py-16 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading centered tag="Join the Team">Current Openings</SectionHeading>
                    <div className="space-y-6 max-w-4xl mx-auto">
                        {openings.map((job, idx) => (
                            <Card key={idx} className="group p-8 hover:border-primary/30 cursor-pointer">
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <span className="text-xs text-primary font-bold uppercase tracking-widest">{job.category}</span>
                                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                            <span className="text-xs text-gray-400 font-medium">{job.location}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-accent group-hover:text-primary transition-colors mb-4">{job.title}</h3>
                                        <p className="text-sm text-gray-400 font-medium leading-relaxed mb-4">{job.description}</p>
                                        <div className="flex items-center text-xs font-bold text-gray-400">
                                            <Briefcase className="w-4 h-4 mr-2" /> {job.type}
                                        </div>
                                    </div>
                                    <div className="md:w-32 flex flex-col justify-center">
                                        <button className="flex items-center text-primary font-bold hover:underline transition-all">
                                            Apply Now <ChevronRight className="w-4 h-4 ml-1" />
                                        </button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                    <div className="text-center mt-12 bg-secondary p-8 rounded-2xl max-w-lg mx-auto border border-gray-100">
                        <p className="text-sm text-gray-500 mb-6 font-medium">Don't see a role that fits? We're always looking for exceptional talent.</p>
                        <Button variant="outline">Email Talent Team</Button>
                    </div>
                </div>
            </section>

            {/* Culture Image */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-[40px] overflow-hidden group">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&fit=crop"
                            alt="AgroMate Team Culture"
                            className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/20 to-transparent p-12 flex flex-col justify-end text-white">
                            <h2 className="text-3xl font-bold mb-4">Values In Action</h2>
                            <p className="text-lg opacity-80 max-w-xl">From our hackathons at Peradeniya to our field visits in Anuradhapura, we build with empathy and excellence.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
