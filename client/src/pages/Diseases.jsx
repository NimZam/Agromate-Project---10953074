import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Microscope, Thermometer } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Diseases = () => {
    const diseases = [
        {
            id: 'blb',
            name: 'Bacterial Leaf Blight',
            scientificName: 'Xanthomonas oryzae pv. oryzae',
            img: '/assets/images/blb_micro.png',
            severity: 'High',
            severityColor: 'text-red-600 bg-red-50',
            description: 'Bacterial Leaf Blight (BLB) is one of the most serious rice diseases in Sri Lanka. It can cause significant yield losses, especially during the Yala season.',
            symptoms: [
                'Water-soaked stripes starting from leaf tips/margins',
                'Wavy yellow to light brown lesions',
                'Bacterial ooze (creamy droplets) from young lesions',
                'Leaves turn grayish-white and dry out (Kresek stage)'
            ],
            prevention: [
                'Use resistant varieties like Bg 300 series',
                'Avoid excessive nitrogen fertilizer application',
                'Drain fields during epidemic conditions',
                'Ensure balanced use of Potassium (K)'
            ]
        },
        {
            id: 'brown-spot',
            name: 'Brown Spot',
            scientificName: 'Cochliobolus miyabeanus',
            img: '/assets/images/brown_spot_grains.png',
            severity: 'Moderate',
            severityColor: 'text-orange-600 bg-orange-50',
            description: 'Commonly associated with nutrient-deficient soils, Brown Spot impacts grain quality and weight. It is often an indicator of poor soil health.',
            symptoms: [
                'Small, oval-shaped dark brown lesions',
                'Yellow halo surrounding older spots',
                'Gray or white centers in mature lesions',
                'Infected grains show black spots (Pox)'
            ],
            prevention: [
                'Improve soil fertility through balanced fertilization',
                'Regular application of organic manure',
                'Use clean, certified seeds for planting',
                'Manage proper drainage throughout the growth cycle'
            ]
        },
        {
            id: 'rice-blast',
            name: 'Rice Blast (Paluva)',
            scientificName: 'Magnaporthe oryzae',
            img: '/assets/images/rice_blast_neck_rot.png',
            severity: 'Critical',
            severityColor: 'text-red-700 bg-red-100',
            description: 'The most destructive disease of rice globally, known locally as "Paluva". It can spread rapidly under high humidity and cool nights, wiping out entire harvests.',
            symptoms: [
                'Spindle/Diamond-shaped lesions on leaves',
                'Gray or white center with brown/reddish borders',
                'Neck rot causing panicles to turn white (Goyam Paluva)',
                'Black/brown discoloration at the nodes'
            ],
            prevention: [
                'Plant at recommended spacing to reduce humidity',
                'Avoid late planting during wet seasons',
                'Early detection through AgroMate AI scanning',
                'Judicious use of fungicides if thresholds are exceeded'
            ]
        }
    ];

    return (
        <div className="pt-24 pb-20">
            {/* Header */}
            <header className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
                <div className="bg-accent rounded-[40px] p-10 md:p-16 text-white relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-widest mb-6"
                        >
                            Rice Health Encyclopedia
                        </motion.span>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                            Know Your Enemies. <br />Protect Your Harvest.
                        </h1>
                        <p className="text-white/80 text-lg leading-relaxed mb-8 italic">
                            Comprehensive guide to the three most critical rice crop diseases in Sri Lanka. Early identification is the key to sustainable farming.
                        </p>
                    </div>
                    {/* Decorative Blob */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] -mr-40 -mt-20" />
                </div>
            </header>

            {/* Disease List */}
            <main className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
                {diseases.map((disease, idx) => (
                    <motion.section
                        key={disease.id}
                        id={disease.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-start`}
                    >
                        {/* Image Carrier */}
                        <div className="w-full lg:w-1/2 group">
                            <div className="rounded-[32px] overflow-hidden shadow-xl relative aspect-video">
                                <img
                                    src={disease.img}
                                    alt={disease.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className={`${disease.severityColor} px-4 py-1.5 rounded-full text-xs font-bold shadow-sm`}>
                                        {disease.severity} Severity
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full lg:w-1/2">
                            <div className="mb-6">
                                <h2 className="text-3xl font-bold text-accent mb-2">{disease.name}</h2>
                                <p className="text-primary italic font-medium">{disease.scientificName}</p>
                            </div>

                            <p className="text-gray-500 mb-8 leading-relaxed">
                                {disease.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div>
                                    <div className="flex items-center space-x-2 mb-4 text-accent">
                                        <Microscope className="w-5 h-5" />
                                        <h4 className="font-bold">Key Symptoms</h4>
                                    </div>
                                    <ul className="space-y-3">
                                        {disease.symptoms.map((symptom, sIdx) => (
                                            <li key={sIdx} className="flex items-start space-x-2 text-sm text-gray-500">
                                                <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 shrink-0" />
                                                <span>{symptom}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <div className="flex items-center space-x-2 mb-4 text-accent">
                                        <ShieldCheck className="w-5 h-5" />
                                        <h4 className="font-bold">Prevention</h4>
                                    </div>
                                    <ul className="space-y-3">
                                        {disease.prevention.map((prevent, pIdx) => (
                                            <li key={pIdx} className="flex items-start space-x-2 text-sm text-gray-500">
                                                <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 shrink-0" />
                                                <span>{prevent}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                ))}
            </main>

            {/* CTA */}
            <section className="mt-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="bg-primary rounded-[40px] p-12 text-center text-white shadow-2xl shadow-primary/20">
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">Found these symptoms in your field?</h3>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/login">
                            <Button className="!bg-white !text-primary hover:!bg-gray-50 px-10 shadow-lg">Start AI Scan</Button>
                        </Link>
                        <p className="text-white/80 font-medium">Free for all farmers.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Diseases;
