import React, { useEffect } from 'react';
import { Search, Upload, Brain, Stethoscope, ArrowRight, ShieldCheck, Zap, Activity, Quote, MessageSquare, CheckCircle, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LandingPage = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    
    useEffect(() => {
        document.title = "AgroMate | " + t('hero.title_start') + " " + t('hero.title_highlight');
    }, [t]);

    const features = [
        { icon: Zap, title: t('support_section.quick_check'), desc: t('support_section.quick_check_desc'), path: '/dashboard' },
        { icon: ShieldCheck, title: t('nav.how_it_works'), desc: t('support_section.how_it_works_desc'), path: '/how-it-works' },
        { icon: Globe, title: t('nav.diseases'), desc: t('support_section.diseases_desc'), path: '/diseases' },
        { icon: Activity, title: t('nav.about'), desc: t('support_section.about_desc'), path: '/about' }
    ];

    const testimonials = [
        { quote: t('testimonials.quote1'), author: t('testimonials.author1'), role: t('testimonials.role1') },
        { quote: t('testimonials.quote2'), author: t('testimonials.author2'), role: t('testimonials.role2') },
        { quote: t('testimonials.quote3'), author: t('testimonials.author3'), role: t('testimonials.role3') },
    ];

    const previewDiseases = [
        { name: "Bacterial Leaf Blight", img: "/assets/images/disease_blight.png", desc: "Yellowish stripes on leaf blades.", id: "blb" },
        { name: "Brown Spot", img: "/assets/images/disease_brown_spot.png", desc: "Dark brown lesions on the leaves.", id: "brown-spot" },
        { name: "Rice Blast", img: "/assets/images/disease_blast.png", desc: "Diamond-shaped lesions with gray centers.", id: "rice-blast" },
    ];

    return (
        <div className="pt-16">
            {/* Hero Section */}
            <section className="relative bg-white overflow-hidden py-16 lg:py-24 animate-fade-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in-up">
                            <div className="inline-flex items-center space-x-2 bg-primary-light/30 border border-primary/10 rounded-full px-4 py-1.5 mb-6">
                                <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{t('hero.badge')}</span>
                                <span className="text-primary text-xs font-bold">{t('hero.badge_text')}</span>
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-extrabold text-accent leading-tight mb-6">
                                {t('hero.title_start')} <span className="text-primary">{t('hero.title_highlight')}</span> {t('hero.title_end')}
                            </h1>
                            <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                                {t('hero.subtitle')}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button size="lg" className="px-8 shadow-xl shadow-primary/20" onClick={() => navigate('/login')}>{t('nav.start_diagnosis')}</Button>
                                <Button variant="secondary" size="lg" className="px-8" onClick={() => navigate('/how-it-works')}>{t('hero.cta_how')}</Button>
                            </div>

                            <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-100">
                                <div className="group">
                                    <h4 className="text-2xl lg:text-3xl font-black text-accent group-hover:text-primary transition-colors">98.2%</h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{t('stats.accuracy')}</p>
                                </div>
                                <div className="group">
                                    <h4 className="text-2xl lg:text-3xl font-black text-accent group-hover:text-primary transition-colors">50K+</h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{t('stats.farmers')}</p>
                                </div>
                                <div className="group">
                                    <h4 className="text-2xl lg:text-3xl font-black text-accent group-hover:text-primary transition-colors">{t('stats.instant')}</h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{t('stats.processing')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative animate-fade-in group">
                            <div className="rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-white">
                                <img
                                    src="/assets/images/hero_paddy.png"
                                    alt="Lush Sri Lankan rice paddy field"
                                    className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-10">
                                    <div className="w-full max-w-sm">
                                        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 text-white shadow-2xl">
                                            <div className="flex items-center space-x-4 mb-4">
                                                <div className="bg-primary p-2.5 rounded-2xl shadow-lg ring-4 ring-primary/20">
                                                    <Brain className="w-6 h-6 text-white" />
                                                </div>
                                                <h5 className="font-black text-xl tracking-tight">{t('ai_intelligence.title')}</h5>
                                            </div>
                                            <p className="text-sm opacity-90 leading-relaxed font-bold italic tracking-tight">{t('ai_intelligence.desc')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Animated blobs */}
                            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
                            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-secondary/30 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-accent mb-4 tracking-tight">{t('support_section.title')}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto font-medium">{t('support_section.desc')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, idx) => (
                            <Card 
                                key={idx} 
                                className="p-8 border-none shadow-sm hover:shadow-xl transition-all group hover:-translate-y-2 duration-300 h-full flex flex-col cursor-pointer"
                                onClick={() => navigate(feature.path)}
                            >
                                <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-accent mb-4">{feature.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Diseases Preview Section */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="text-left">
                            <h2 className="text-4xl font-black text-accent mb-4 tracking-tight">{t('diseases_preview.title')}</h2>
                            <p className="text-gray-500 font-medium max-w-xl">{t('diseases_preview.subtitle')}</p>
                        </div>
                        <Button
                            variant="outline"
                            className="mt-8 md:mt-0 px-8 rounded-2xl font-black text-sm"
                            onClick={() => navigate('/diseases')}
                        >
                            {t('diseases_preview.view_library')} <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {previewDiseases.map((disease, idx) => (
                            <div 
                                key={idx} 
                                className="group cursor-pointer transform transition-all duration-300 hover:-translate-y-2"
                                onClick={() => navigate(`/diseases#${disease.id}`)}
                            >
                                <div className="relative h-64 rounded-[32px] overflow-hidden mb-6 shadow-lg shadow-black/5 ring-1 ring-black/5">
                                    <img
                                        src={disease.img}
                                        alt={disease.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1530519729491-acf50923622c?q=80&w=400&fit=crop'; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                        <p className="text-white text-xs font-bold uppercase tracking-widest">{disease.name}</p>
                                    </div>
                                </div>
                                <h4 className="text-xl font-black text-accent mb-2 group-hover:text-primary transition-colors">{disease.name}</h4>
                                <p className="text-sm text-gray-400 font-bold italic leading-relaxed">{disease.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-accent text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black mb-4 tracking-tight">{t('testimonials.title')}</h2>
                        <p className="text-white/50 font-medium max-w-2xl mx-auto">{t('testimonials.subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t_item, idx) => (
                            <Card key={idx} className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-[32px] hover:bg-white/10 transition-all duration-500">
                                <Quote className="w-10 h-10 text-primary/40 mb-6" />
                                <p className="text-lg font-medium leading-relaxed italic mb-8 text-white/90">
                                    "{t_item.quote}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-black uppercase text-xs">
                                        {t_item.author.charAt(0)}
                                    </div>
                                    <div>
                                        <h5 className="font-black text-sm tracking-tight">{t_item.author}</h5>
                                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{t_item.role}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Compact CTA section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="relative group p-1">
                        {/* Glow background effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-[70px] blur-2xl opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        
                        <div className="bg-[#0f172a] rounded-[60px] p-10 lg:px-12 lg:py-20 text-center text-white relative overflow-hidden shadow-3xl ring-1 ring-white/10">
                            {/* Decorative blur elements */}
                            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

                            <div className="relative z-10 max-w-4xl mx-auto">
                                <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
                                    <ShieldCheck className="w-4 h-4 text-primary" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t('common.secure')}</span>
                                </div>
                                
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-[1.1] tracking-tighter">
                                    {t('ai_intelligence.future_food')}
                                </h2>
                                
                                <p className="text-base md:text-lg text-white/50 mb-10 leading-relaxed font-medium max-w-xl mx-auto tracking-tight">
                                    {t('footer.desc')}
                                </p>
                                
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                                    <Button
                                        size="lg"
                                        className="bg-primary text-white hover:bg-white hover:text-[#0f172a] transform hover:scale-105 active:scale-95 flex items-center px-10 py-5 text-lg font-black shadow-[0_20px_50px_rgba(34,197,94,0.3)] transition-all duration-500 rounded-[24px] group relative overflow-hidden"
                                        onClick={() => navigate('/register')}
                                    >
                                        <span className="relative z-10 flex items-center">
                                            {t('nav.register')} 
                                            <ArrowRight className="w-7 h-7 ml-3 group-hover:translate-x-2 transition-transform duration-500" />
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
                                    </Button>
                                    
                                    <div className="flex -space-x-4">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-12 h-12 rounded-full border-4 border-[#0f172a] bg-gray-800 overflow-hidden shadow-xl">
                                                <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="user" className="w-full h-full object-cover opacity-80" />
                                            </div>
                                        ))}
                                        <div className="w-12 h-12 rounded-full border-4 border-[#0f172a] bg-primary flex items-center justify-center text-[10px] font-black text-white shadow-xl">
                                            50K+
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-8 text-[10px] font-bold text-white/30 uppercase tracking-[0.3em]">{t('stats.farmers')} {t('common.joined_movement')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background decorative elements */}
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            </section>
        </div>
    );
};

export default LandingPage;
