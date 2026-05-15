import React, { useState, useEffect } from 'react';
import { Mail, Lock, LogIn, ArrowRight, User, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Logo from '../components/ui/Logo';

const Auth = () => {
    const navigate = useNavigate();
    const { login, register, isAuthenticated } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Form States
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                if (formData.password !== formData.confirmPassword) {
                    throw new Error('Passwords do not match');
                }
                await register({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Authentication failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-secondary/50 pt-32 pb-16 px-4">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
                {/* Left Side: Auth Card */}
                <div className="w-full max-w-lg">
                    <Card className="p-8 lg:p-12">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-extrabold text-accent mb-3">Welcome to AgroMate</h1>
                            <p className="text-sm text-gray-500 max-w-xs mx-auto">
                                {isLogin ? 'Login to access your dashboard' : 'Start protecting your crops with AI'}
                            </p>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-gray-100 mb-8">
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 pb-4 text-sm font-bold transition-all ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                Login
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 pb-4 text-sm font-bold transition-all ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                Register
                            </button>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm animate-shake">
                                <AlertCircle className="w-5 h-5 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div>
                                    <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-2">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your Name"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="yourname@email.com"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="block text-xs font-bold text-accent uppercase tracking-wider">Password</label>
                                    {isLogin && <a href="#" className="text-[10px] font-bold text-primary hover:underline">Forgot Password?</a>}
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="password"
                                        name="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    />
                                </div>
                            </div>

                            {!isLogin && (
                                <div>
                                    <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-2">Confirm Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            required
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                        />
                                    </div>
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full py-4 gap-2 text-lg"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        {isLogin ? 'Login to Dashboard' : 'Create Account'} <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Help Center</span></div>
                        </div>

                        <p className="mt-8 text-center text-sm text-gray-500">
                             {isLogin ? (
                                <>Don't have an account? <button onClick={() => setIsLogin(false)} className="text-primary font-bold hover:underline">Register as a User</button></>
                            ) : (
                                <>Already have an account? <button onClick={() => setIsLogin(true)} className="text-primary font-bold hover:underline">Login here</button></>
                            )}
                        </p>
                    </Card>
                </div>

                {/* Right Side: Info Graphic */}
                <div className="hidden lg:block w-72 h-96 relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl opacity-50" />
                    <Card className="relative h-full flex flex-col items-center justify-center bg-white/70 backdrop-blur-md border-white/50 text-center p-6">
                        <div className="mb-6 opacity-30">
                            <Logo iconSize="w-12 h-12" textSize="text-3xl" className="flex-col !space-x-0 gap-4" />
                        </div>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Secure Connection</h4>
                        <p className="text-xs text-gray-400 px-4">Your analysis data and personal records are encrypted and stored securely in our private database.</p>
                        <div className="w-full space-y-3 mt-8">
                            <div className="h-2 bg-primary/20 rounded-full w-full" />
                            <div className="h-2 bg-primary/20 rounded-full w-3/4 mx-auto" />
                            <div className="h-2 bg-primary/20 rounded-full w-1/2 mx-auto" />
                        </div>
                    </Card>
                </div>
            </div>

            <div className="mt-16 text-center text-[10px] text-gray-400 font-medium">
                © 2026 AgroMate Project. All rights reserved.
            </div>
        </div>
    );
};

export default Auth;
