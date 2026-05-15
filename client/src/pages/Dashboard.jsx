import React, { useState, useEffect, useRef } from 'react';
import { Upload, Activity, Target, Search, ArrowRight, Loader2, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { diseaseService } from '../services/api';

const Dashboard = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [recentDiagnoses, setRecentDiagnoses] = useState([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(true);
    const [statsData, setStatsData] = useState({ totalUploads: '0', mostDetected: 'Loading...', avgConfidence: '0%' });

    const stats = [
        { label: t('dashboard.stats.total_uploads'), value: statsData.totalUploads, icon: Upload, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: t('dashboard.stats.most_detected'), value: statsData.mostDetected, icon: Activity, color: 'text-orange-500', bg: 'bg-orange-50' },
        { label: t('dashboard.stats.avg_confidence'), value: statsData.avgConfidence, icon: Target, color: 'text-primary', bg: 'bg-primary-light' },
    ];

    useEffect(() => {
        fetchHistory();
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await diseaseService.getStats();
            if (response.success) {
                setStatsData({
                    totalUploads: response.data.totalUploads.toString(),
                    mostDetected: response.data.mostDetected,
                    avgConfidence: `${response.data.avgConfidence}%`
                });
            }
        } catch (error) {
            // Stats fetch fail
        }
    };

    const fetchHistory = async () => {
        try {
            const response = await diseaseService.getHistory();
            if (response.success) {
                setRecentDiagnoses(response.data.slice(0, 4));
            }
        } catch (error) {
            // Silent fail for history fetch in dashboard
        } finally {
            setIsLoadingHistory(false);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;

        setIsAnalyzing(true);
        try {
            const formData = new FormData();
            formData.append('image', selectedFile);

            const response = await diseaseService.predict(formData);
            
            // Safety check for response structure
            if (response && response.success && response.data) {
                navigate(`/results/${response.data._id}`, { 
                    state: { prediction: response.data } 
                });
            } else {
                throw new Error(t('common.error'));
            }
        } catch (error) {
            console.error('Analysis error:', error);
            const message = error.response?.data?.message || error.message || t('common.error');
            alert(message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    return (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">{t('dashboard.welcome')}</h1>
                <p className="text-slate-500 text-sm">{t('dashboard.subtitle')}</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, idx) => (
                    <Card 
                        key={idx} 
                        className="flex items-center space-x-4 border-none shadow-sm hover:shadow-lg transition-all group cursor-pointer"
                        onClick={() => navigate(idx === 0 ? '/history' : '/history')}
                    >
                        <div className={`${stat.bg} p-3 rounded-xl group-hover:scale-105 transition-transform`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                            <h3 className="text-xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Modern Diagnosis Hub */}
            <section className="mb-20">
                <Card className="p-0 overflow-hidden border-none shadow-2xl rounded-[32px] bg-white">
                    <div className="flex flex-col">
                        {/* Clean Header Section */}
                        <div className="bg-slate-900 p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50"></div>
                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                                        <Activity className="w-3.5 h-3.5 text-primary" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">AI Engine v4.2 Active</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                                        Smart Plant <span className="text-primary">Health Tool</span>
                                    </h2>
                                    <p className="text-slate-400 font-medium">{t('dashboard.tool.desc')}</p>
                                </div>
                                
                                <div className="flex gap-2 p-1.5 bg-white/5 rounded-2xl border border-white/10">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex flex-col items-center gap-1 px-3 py-1">
                                            <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary">
                                                {i}
                                            </div>
                                            <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Step {i}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Main Interactive Studio */}
                        <div className="p-6 md:p-10">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                                {/* Left: Clean Drop Zone */}
                                <div className="lg:col-span-7">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileSelect}
                                        className="hidden"
                                        accept="image/*"
                                    />

                                    <div
                                        onClick={triggerFileInput}
                                        className={`relative w-full aspect-[16/10] rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden flex flex-col items-center justify-center group/drop ${
                                            previewUrl 
                                            ? 'border-primary/50 bg-primary/5' 
                                            : 'border-slate-200 bg-slate-50 hover:border-primary/40 hover:bg-white hover:shadow-xl'
                                        }`}
                                    >
                                        {previewUrl ? (
                                            <div className="w-full h-full relative group/img">
                                                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-sm">
                                                    <div className="bg-white/20 p-4 rounded-full backdrop-blur-md border border-white/30">
                                                        <Upload className="text-white w-6 h-6" />
                                                    </div>
                                                    <span className="mt-3 text-white font-bold text-xs">Change Image</span>
                                                </div>
                                                
                                                <div className="absolute bottom-6 left-6 right-6">
                                                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between shadow-lg border border-white/50">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                                                                <CheckCircle2 className="w-5 h-5 text-primary" />
                                                            </div>
                                                            <div>
                                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</p>
                                                                <p className="text-sm font-bold text-slate-900">{t('dashboard.tool.ready')}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center text-center p-8">
                                                <div className="mb-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                                                    <Upload className="w-10 h-10 text-primary" />
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 mb-2">{t('dashboard.tool.drop_zone')}</h3>
                                                <p className="text-slate-500 text-sm mb-6 max-w-xs">
                                                    Select a clear photo of the leaf or <span className="text-primary font-bold cursor-pointer">{t('dashboard.tool.browse')}</span>
                                                </p>
                                                <div className="flex items-center gap-4 bg-white px-5 py-2.5 rounded-xl border border-slate-100 shadow-sm">
                                                    <div className="flex -space-x-1">
                                                        <div className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-[7px] font-bold text-slate-500">JPG</div>
                                                        <div className="w-5 h-5 rounded bg-slate-100 flex items-center justify-center text-[7px] font-bold text-slate-500">PNG</div>
                                                    </div>
                                                    <div className="w-[1px] h-3 bg-slate-200"></div>
                                                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Max 5MB</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right: Clean Timeline */}
                                <div className="lg:col-span-5 flex flex-col justify-between self-stretch py-2">
                                    <div className="relative space-y-8 pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="relative">
                                                <div className="absolute -left-[37px] top-1.5 w-5 h-5 rounded-full border-4 border-white bg-slate-200 z-10"></div>
                                                <div>
                                                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Phase 0{i}</h4>
                                                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{t(`dashboard.tool.step${i}`)}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-10">
                                        <Button
                                            size="lg"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleAnalyze();
                                            }}
                                            disabled={!selectedFile || isAnalyzing}
                                            className="w-full py-3 rounded-xl font-bold gap-2"
                                        >
                                            {isAnalyzing ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    <span>{t('dashboard.tool.analyzing')}...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Search className="w-5 h-5" />
                                                    <span>{t('dashboard.tool.start_scan')}</span>
                                                    <ArrowRight className="w-4 h-4 ml-1 opacity-50" />
                                                </>
                                            )}
                                        </Button>

                                        <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                            Secure AI Processing
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </section>

            <section>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">{t('dashboard.recent')}</h2>
                    <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-primary font-bold flex items-center hover:gap-1 transition-all" 
                        onClick={() => navigate('/history')}
                    >
                        {t('common.view_all')} <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                </div>

                {isLoadingHistory ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin text-primary/30" />
                    </div>
                ) : recentDiagnoses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recentDiagnoses.map((diagnosis) => (
                            <Card key={diagnosis._id} className="p-0 overflow-hidden flex flex-col group cursor-pointer border-slate-100 hover:shadow-xl transition-all duration-300" onClick={() => navigate(`/results/${diagnosis._id}`, { state: { prediction: diagnosis } })}>
                                <div className="relative h-48 bg-slate-50 overflow-hidden">
                                    <img 
                                        src={diagnosis.imageUrl?.startsWith('http') ? diagnosis.imageUrl : `http://localhost:5000${diagnosis.imageUrl || ''}`} 
                                        alt={diagnosis.diseaseName} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = '/assets/images/placeholder-leaf.png';
                                        }}
                                    />
                                    <div className="absolute top-3 right-3 z-10">
                                        <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${
                                            diagnosis.status === 'Healthy' ? 'bg-emerald-500 text-white' :
                                            diagnosis.status === 'Warning' ? 'bg-amber-500 text-white' :
                                            'bg-red-500 text-white'
                                        }`}>
                                            {diagnosis.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-slate-900 truncate pr-2 text-base tracking-tight group-hover:text-primary transition-colors">{diagnosis.diseaseName}</h3>
                                        <span className={`text-sm font-bold italic ${
                                            diagnosis.status === 'Healthy' ? 'text-primary' :
                                            diagnosis.status === 'Warning' ? 'text-amber-500' : 'text-red-500'
                                        }`}>{Math.round(diagnosis.confidence * 100)}%</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-4">{new Date(diagnosis.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                                    <div className="mt-auto pt-2 relative">
                                        <ProgressBar value={diagnosis.confidence * 100} color={diagnosis.status === 'Healthy' ? 'success' : diagnosis.status === 'Warning' ? 'warning' : 'danger'} size="sm" />
                                        <div className="flex items-center justify-between mt-4">
                                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{t('common.view_details')}</span>
                                            <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="py-24 text-center border-dashed border-2 border-gray-100 bg-transparent">
                        <div className="max-w-xs mx-auto">
                            <Info className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                                {t('dashboard.no_history')}
                            </p>
                        </div>
                    </Card>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
