import React, { useEffect } from 'react';
import { ShieldCheck, HeartPulse, Microscope, Users, Globe, Award, Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Card from '../components/ui/Card';

const About = () => {
    const { t } = useTranslation();

    useEffect(() => {
        document.title = t('nav.about') + " | AgroMate AI Project";
    }, [t]);

    const stats = [
        { label: t('stats.samples'), value: '500,000+' },
        { label: t('stats.accuracy'), value: '98.2%' },
        { label: t('stats.districts'), value: '25' },
        { label: t('stats.farmers'), value: '1,200+' },
    ];

    const team = [
        { name: 'Dr. Aruna Perera', role: 'Head of Plant Pathology', img: '/assets/images/expert_1.png' },
        { name: 'Prof. Nimmi Silva', role: 'AI Lead Scientist', img: '/assets/images/expert_2.png' },
        { name: 'Sahan Gunawardena', role: 'Full Stack Developer', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&fit=crop' },
        { name: 'Dr. Kavindi Fernando', role: 'Field Specialist', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&fit=crop' },
    ];

    return (
        <div className="pt-16 pb-16 animate-fade-in">
            {/* Mission Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">{t('about_page.mission_badge')}</span>
                            <h1 className="text-4xl lg:text-5xl font-extrabold text-accent mb-8 leading-tight">
                                {t('about_page.mission_title')}
                            </h1>
                            <p className="text-lg text-gray-500 mb-6 leading-relaxed">
                                {t('about_page.mission_p1')}
                            </p>
                            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                                {t('about_page.mission_p2')}
                            </p>

                            <div className="grid grid-cols-2 gap-8">
                                {stats.map((stat, idx) => (
                                    <div key={idx}>
                                        <h4 className="text-3xl font-bold text-accent">{stat.value}</h4>
                                        <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="rounded-[40px] overflow-hidden shadow-2xl">
                                <img
                                    src="/assets/images/about_mission.png"
                                    alt="Modern Rice Farming Research"
                                    className="w-full h-[600px] object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 bg-primary p-8 rounded-3xl text-white shadow-xl hidden md:block max-w-xs">
                                <Award className="w-10 h-10 mb-4 opacity-50" />
                                <p className="text-lg font-bold mb-2 italic">{t('about_page.award_title')}</p>
                                <p className="text-sm opacity-80">{t('about_page.award_desc')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-accent mb-4">{t('about_page.values_title')}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto italic">{t('about_page.values_subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-10 bg-white rounded-2xl shadow-sm hover:-translate-y-2 transition-transform duration-300">
                            <div className="bg-primary-light w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                                <HeartPulse className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-accent mb-4">{t('about_page.value1_title')}</h3>
                            <p className="text-sm text-gray-500">{t('about_page.value1_desc')}</p>
                        </div>
                        <div className="p-10 bg-white rounded-2xl shadow-sm hover:-translate-y-2 transition-transform duration-300">
                            <div className="bg-primary-light w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
                                <Microscope className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-accent mb-4">{t('about_page.value2_title')}</h3>
                            <p className="text-sm text-gray-500">{t('about_page.value2_desc')}</p>
                        </div>
                        <div className="p-10 bg-white rounded-2xl shadow-sm hover:-translate-y-2 transition-transform duration-300">
                            <div className="bg-primary-light w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-6">
                                <Globe className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-accent mb-4">{t('about_page.value3_title')}</h3>
                            <p className="text-sm text-gray-500">{t('about_page.value3_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="text-left">
                            <h2 className="text-3xl font-bold text-accent mb-4">{t('about_page.expert_team')}</h2>
                            <p className="text-gray-500">{t('about_page.team_desc')}</p>
                        </div>
                        <button className="flex items-center text-primary font-bold hover:underline mt-4 md:mt-0">
                            {t('common.view_all')} <Users className="w-4 h-4 ml-2" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <div key={idx} className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-3xl mb-4 h-72">
                                    <img
                                        src={member.img}
                                        alt={member.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                        <p className="text-white text-xs font-medium">{t('common.view_details')}</p>
                                    </div>
                                </div>
                                <h4 className="text-lg font-bold text-accent group-hover:text-primary transition-colors">{member.name}</h4>
                                <p className="text-sm text-gray-400 font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section id="partners" className="py-24 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-12">{t('about_page.partners_title')}</p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center space-x-2 text-accent font-bold text-xl"><Leaf className="w-8 h-8 text-primary" /> <span>Agriculture Ministry</span></div>
                        <div className="flex items-center space-x-2 text-accent font-bold text-xl"><Globe className="w-8 h-8 text-blue-500" /> <span>UNDP Sri Lanka</span></div>
                        <div className="flex items-center space-x-2 text-accent font-bold text-xl"><Users className="w-8 h-8 text-orange-500" /> <span>Farmers Trust</span></div>
                        <div className="flex items-center space-x-2 text-accent font-bold text-xl"><Microscope className="w-8 h-8 text-green-500" /> <span>University of Peradeniya</span></div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
