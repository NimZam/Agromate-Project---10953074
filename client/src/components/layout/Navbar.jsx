import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, 
    X, 
    Leaf, 
    LayoutDashboard, 
    History, 
    Info, 
    BookOpen, 
    MessageCircle,
    Globe,
    LogOut,
    User,
    Bell
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'si' : 'en';
        i18n.changeLanguage(newLang);
    };

    const navLinks = [
        { name: t('nav.home'), path: '/', icon: Leaf },
        { name: t('nav.about'), path: '/about', icon: Info },
        { name: t('nav.how_it_works'), path: '/how-it-works', icon: Globe },
        { name: t('nav.diseases'), path: '/diseases', icon: BookOpen },
    ];

    const authLinks = [
        { name: t('nav.dashboard'), path: '/dashboard', icon: LayoutDashboard },
        { name: t('nav.history'), path: '/history', icon: History },
    ];

    // Admin Specific Links
    const adminLinks = [
        { name: 'Admin Dash', path: '/admin', icon: LayoutDashboard },
        { name: 'Manage Users', path: '/admin/users', icon: User },
        { name: 'System History', path: '/admin/history', icon: History },
    ];

    // Determine which links to show based on user role
    const activeLinks = user?.isAdmin ? adminLinks : navLinks;
    const activeAuthLinks = user?.isAdmin ? [] : (isAuthenticated ? authLinks : []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg py-2' : 'bg-transparent py-4'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
                            <Leaf className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-accent tracking-tighter decoration-primary underline-offset-4 decoration-2">Agro<span className="text-primary">Mate</span></span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {[...activeLinks, ...activeAuthLinks].map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => `
                                    px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2
                                    ${isActive 
                                        ? 'bg-primary/10 text-primary' 
                                        : 'text-gray-500 hover:bg-gray-100 hover:text-accent'}
                                `}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop Right Side */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {/* Language Switcher */}
                        <button 
                            onClick={toggleLanguage}
                            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-black text-accent bg-secondary hover:bg-gray-200 transition-all border border-gray-100"
                        >
                            <Globe className="w-4 h-4 text-primary" />
                            <span className="uppercase">{i18n.language === 'en' ? 'SI' : 'EN'}</span>
                        </button>

                        {!isAuthenticated ? (
                            <div className="flex items-center space-x-2">
                                <Link to="/login" className="text-sm font-bold text-gray-500 hover:text-primary px-4 py-2">{t('nav.login')}</Link>
                                <Link to="/register">
                                    <Button variant="primary" size="sm" className="px-6 shadow-lg shadow-primary/20">{t('nav.register')}</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/dashboard" className="p-2 text-gray-500 hover:text-primary transition-colors">
                                    <LayoutDashboard className="w-5 h-5" />
                                </Link>
                                <div className="h-8 w-px bg-gray-200" />
                                <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => navigate('/dashboard')}>
                                    <div className="w-9 h-9 rounded-xl bg-primary-light flex items-center justify-center text-primary font-bold overflow-hidden border border-primary-light group-hover:border-primary transition-all">
                                        <span className="text-sm uppercase">{user?.name?.charAt(0) || 'U'}</span>
                                    </div>
                                    <div className="hidden xl:block">
                                        <p className="text-xs font-black text-accent leading-none">{user?.name?.split(' ')[0]}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5 tracking-widest">{user?.isAdmin ? 'ADMIN' : 'FARMER'}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={logout}
                                    className="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-100"
                                    title={t('nav.logout')}
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center space-x-4">
                        <button 
                            onClick={toggleLanguage}
                            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-black text-accent bg-secondary border border-gray-100"
                        >
                            <Globe className="w-4 h-4 text-primary" />
                            <span className="uppercase">{i18n.language === 'en' ? 'SI' : 'EN'}</span>
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-2xl"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {[...activeLinks, ...activeAuthLinks].map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    className={({ isActive }) => `
                                        flex items-center space-x-3 px-4 py-4 rounded-2xl text-base font-bold transition-all
                                        ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50'}
                                    `}
                                >
                                    <link.icon className="w-5 h-5" />
                                    <span>{link.name}</span>
                                </NavLink>
                            ))}
                            {!isAuthenticated ? (
                                <div className="grid grid-cols-2 gap-4 mt-6 px-4">
                                    <Link to="/login" className="w-full">
                                        <Button variant="secondary" className="w-full">{t('nav.login')}</Button>
                                    </Link>
                                    <Link to="/register" className="w-full">
                                        <Button variant="primary" className="w-full">{t('nav.register')}</Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="mt-6 px-4">
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start text-red-500 border-red-100 hover:bg-red-50"
                                        onClick={logout}
                                    >
                                        <LogOut className="w-5 h-5 mr-3" />
                                        {t('nav.logout')}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
