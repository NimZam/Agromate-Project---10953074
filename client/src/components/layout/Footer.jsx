import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Twitter, Facebook, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: 'Platform',
            links: [
                { name: 'Dashboard', href: '/dashboard' },
                { name: 'How it Works', href: '/how-it-works' },
                { name: 'Disease Library', href: '/diseases' },
            ]
        },
        {
            title: 'Company',
            links: [
                { name: 'About Us', href: '/about' },
                { name: 'Careers', href: '/careers' },
                { name: 'Partners', href: '/about#partners' },
            ]
        }
    ];

    return (
        <footer id="contact" className="bg-white border-t border-gray-100 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <div className="bg-primary p-2 rounded-lg">
                                <Leaf className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-accent">AgroMate</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed mb-8">
                            Advancing Sri Lankan agriculture through artificial intelligence.
                            Dedicated to sustainable farming and food security for the next generation.
                        </p>
                        <div className="flex space-x-4">
                            {[Twitter, Facebook, Instagram, Linkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {footerLinks.map((column, idx) => (
                        <div key={idx}>
                            <h4 className="text-sm font-bold text-accent uppercase tracking-widest mb-6">{column.title}</h4>
                            <ul className="space-y-4">
                                {column.links.map((link, lIdx) => (
                                    <li key={lIdx}>
                                        <Link to={link.href} className="text-sm text-gray-500 hover:text-primary transition-colors flex items-center group">
                                            <ArrowRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-sm font-bold text-accent uppercase tracking-widest mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-sm text-gray-500">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>123 Agri-Innovation Hub, Peradeniya, Sri Lanka</span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-gray-500">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span>+94 (11) 234-5678</span>
                            </li>
                            <li className="flex items-center space-x-3 text-sm text-gray-500">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>support@agromate.lk</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Box */}
                <div className="bg-secondary rounded-[32px] p-8 lg:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 border border-gray-100">
                    <div className="max-w-md text-center lg:text-left">
                        <h3 className="text-2xl font-bold text-accent mb-2">Weekly Crop Intelligence</h3>
                        <p className="text-sm text-gray-500">Get the latest disease alerts and farming insights directly to your inbox.</p>
                    </div>
                    <div className="flex w-full lg:w-auto gap-3">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="bg-white border border-gray-100 px-6 py-4 rounded-2xl flex-grow lg:min-w-[300px] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <Button className="whitespace-nowrap px-8">Subscribe</Button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-400">
                        &copy; {currentYear} AgroMate AI Project. Built for Sri Lankan Farmers.
                    </p>
                    <div className="flex space-x-8">
                        <Link to="/privacy-policy" className="text-xs text-gray-400 hover:text-primary transition-colors font-medium">Privacy Policy</Link>
                        <Link to="/terms" className="text-xs text-gray-400 hover:text-primary transition-colors font-medium">Terms of Service</Link>
                        <Link to="/cookies" className="text-xs text-gray-400 hover:text-primary transition-colors font-medium">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
