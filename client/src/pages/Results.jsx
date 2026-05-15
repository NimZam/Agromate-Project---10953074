import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    ArrowLeft, Share2, Download, MapPin, Tablet, Sprout,
    CheckCircle2, FlaskConical, ShieldAlert, Bug, Activity,
    Target, Loader2, RefreshCw, AlertTriangle
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import api from '../services/api';

const DiagnosisResults = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const [prediction, setPrediction] = useState(location.state?.prediction || null);
    const [isLoading, setIsLoading] = useState(!prediction);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!prediction && id) {
            fetchPrediction();
        }
    }, [id, prediction]);

    const fetchPrediction = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/diseases/history');
            if (response.data.success) {
                const found = response.data.data.find(p => p._id === id);
                if (found) {
                    setPrediction(found);
                } else {
                    setError(t('common.error'));
                }
            }
        } catch (err) {
            setError(t('common.error'));
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="pt-32 pb-16 px-4 flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                <p className="text-gray-500 font-medium">{t('results.loading')}</p>
            </div>
        );
    }

    if (error || !prediction) {
        return (
            <div className="pt-32 pb-16 px-4 flex flex-col items-center justify-center min-h-[60vh]">
                <AlertTriangle className="w-16 h-16 text-warning mb-4" />
                <h2 className="text-2xl font-bold text-accent mb-2">Oops!</h2>
                <p className="text-gray-500 mb-8">{error || t('common.error')}</p>
                <Button onClick={() => navigate('/dashboard')}>{t('common.back_to_dashboard')}</Button>
            </div>
        );
    }

    const isHealthy = prediction.status === 'Healthy' || prediction.diseaseName === 'Healthy';
    const isWarning = prediction.status === 'Warning';
    const isInvalid = prediction.status === 'Invalid' || prediction.diseaseName === 'Invalid';
    const confidencePercent = Math.round(prediction.confidence * 100);

    // Dynamic Translation Helper
    const lang = i18n.language === 'si' ? 'si' : 'en';
    const content = prediction.translations?.[lang] || {
        name: prediction.diseaseName,
        description: prediction.description,
        symptoms: prediction.symptoms || [],
        treatment: prediction.treatment || {},
        prevention: prediction.prevention || []
    };

    return (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Breadcrumb & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <Link to="/history" className="flex items-center text-sm text-gray-500 hover:text-primary mb-2 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-1" /> {t('results.back_to_history')}
                    </Link>
                    <h1 className="text-3xl font-bold text-accent mb-1">
                        {isInvalid ? t('results.out_of_scope') : t('results.diagnosis_results')}
                    </h1>
                    <div className="flex items-center text-xs text-gray-400">
                        <Bug className="w-3.5 h-3.5 mr-1" />
                        <span>{t('results.analysis_id')}: #{prediction._id.substring(0, 8).toUpperCase()}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(prediction.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" className="gap-2 text-gray-500 hover:text-primary" onClick={() => navigate('/dashboard')}>
                        <RefreshCw className="w-4 h-4" /> New Analysis
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Image & Metadata */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-0 overflow-hidden bg-gray-50 flex items-center justify-center min-h-[320px]" hover={false}>
                        <div className="relative w-full h-full">
                            <img
                                src={`http://localhost:5000${prediction.imageUrl}`}
                                alt="Analyzed Leaf"
                                className="w-full h-80 object-cover"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/assets/images/placeholder-leaf.png';
                                }}
                            />
                            <div className="absolute top-4 left-4 z-10">
                                <Badge variant="gray" className="bg-black/50 text-white backdrop-blur-sm border-none px-3">
                                    {t('results.analyzed_image')}
                                </Badge>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">{t('results.sample_metadata')}</h3>
                        <div className="grid grid-cols-1 gap-y-6">
                            <div className="flex items-start gap-3">
                                <div className="text-primary mt-1"><MapPin className="w-4 h-4" /></div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{t('results.storage_path')}</p>
                                    <p className="text-sm font-semibold text-accent truncate max-w-[200px]">{prediction.imageUrl}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="text-primary mt-1"><Sprout className="w-4 h-4" /></div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{t('results.original_filename')}</p>
                                    <p className="text-sm font-semibold text-accent">{prediction.imageTitle || 'Uploaded Image'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="text-primary mt-1"><Tablet className="w-4 h-4" /></div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{t('results.analysis_status')}</p>
                                    <p className="text-sm font-semibold text-accent">AI Complete</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Center & Right Column: Analysis Detail */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div>
                                <p className={`text-[10px] uppercase font-bold tracking-widest mb-1 ${isInvalid ? 'text-red-500' : 'text-primary'}`}>
                                    {isInvalid ? t('results.scope_protection') : t('results.detected_result')}
                                </p>
                                <h2 className="text-3xl font-bold text-accent">
                                    {content.name}
                                    {!isHealthy && !isInvalid && prediction.scientificName && (
                                        <span className="text-gray-400 text-xl block md:inline md:ml-2 font-medium italic">({prediction.scientificName})</span>
                                    )}
                                </h2>
                            </div>
                            <Badge
                                variant={isHealthy ? 'success' : isInvalid ? 'danger' : isWarning ? 'warning' : 'danger'}
                                className={`px-4 py-1.5 self-start md:self-center ${isHealthy ? 'bg-green-100 text-green-700' :
                                    isInvalid ? 'bg-red-100 text-red-700' :
                                        isWarning ? 'bg-orange-100 text-orange-700' :
                                            'bg-red-100 text-red-700'
                                    }`}
                            >
                                {isHealthy ? t('results.status_healthy') : isInvalid ? t('results.status_invalid') : isWarning ? t('results.status_warning') : t('results.status_action')}
                            </Badge>
                        </div>

                        {isInvalid ? (
                            <div className="mb-8 p-8 bg-red-50/50 rounded-2xl border border-red-100 flex items-center gap-6">
                                <div className="p-4 bg-red-100 rounded-full text-red-600">
                                    <AlertTriangle className="w-10 h-10" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-red-800 mb-2">{t('results.invalid_title')}</h4>
                                    <p className="text-red-600 font-medium">
                                        {content.description}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="mb-8 p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-sm font-bold text-accent">{t('results.confidence_score')}</span>
                                    <span className={`text-xl font-extrabold ${isWarning ? 'text-orange-500' : 'text-accent'}`}>
                                        {confidencePercent}%
                                    </span>
                                </div>
                                <ProgressBar
                                    value={confidencePercent}
                                    size="lg"
                                    color={isHealthy ? 'success' : isWarning ? 'warning' : 'danger'}
                                />
                            </div>
                        )}

                        <div className="space-y-6 text-gray-600">
                            <div>
                                <h4 className="text-lg font-bold text-accent mb-3">{t('results.description')}</h4>
                                <p className="text-sm leading-relaxed">
                                    {content.description || 'No description available for this detection.'}
                                </p>
                            </div>

                            {!isHealthy && !isInvalid && content.symptoms && content.symptoms.length > 0 && (
                                <div>
                                    <h4 className="text-lg font-bold text-accent mb-4">{t('results.symptoms')}</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {content.symptoms.map((symptom, idx) => (
                                            <div key={idx} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-gray-100 italic">
                                                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                                                <span className="text-sm">{symptom}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Treatment Plan Section */}
                    {!isHealthy && !isInvalid && content.treatment && (
                        <Card className="relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 bg-primary h-full" />
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-primary-light p-2.5 rounded-xl">
                                    <FlaskConical className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-accent">{t('results.treatment_plan')}</h3>
                            </div>

                            <div className="space-y-8">
                                {content.treatment.chemical && (
                                    <div>
                                        <h4 className="flex items-center text-sm font-bold text-red-600 uppercase tracking-wider mb-4">
                                            <div className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2" /> {t('results.chemical_control')}
                                        </h4>
                                        <p className="text-sm text-gray-700 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                            {content.treatment.chemical}
                                        </p>
                                    </div>
                                )}

                                {content.treatment.organic && (
                                    <div>
                                        <h4 className="flex items-center text-sm font-bold text-primary uppercase tracking-wider mb-4">
                                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" /> {t('results.organic_alternatives')}
                                        </h4>
                                        <p className="text-sm text-gray-700 bg-primary-light/50 p-4 rounded-xl border border-primary-light">
                                            {content.treatment.organic}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    )}

                    {/* Prevention Section */}
                    {!isHealthy && !isInvalid && content.prevention && content.prevention.length > 0 && (
                        <Card className="bg-primary/5 border-primary/10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-white p-2.5 rounded-xl shadow-sm">
                                    <ShieldAlert className="w-6 h-6 text-warning" />
                                </div>
                                <h3 className="text-xl font-bold text-accent">{t('results.prevention_care')}</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {content.prevention.map((item, idx) => (
                                    <div key={idx} className="flex gap-4 items-start">
                                        <div className="p-2 bg-white rounded-lg h-fit shadow-sm">
                                            <Sprout className="w-5 h-5 text-green-500" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-sm text-accent mb-1">{t('results.step')} {idx + 1}</h5>
                                            <p className="text-xs text-gray-500 leading-relaxed">{item}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
                        <button 
                            onClick={() => alert("Thank you for your feedback! Our agricultural experts will review this diagnosis to improve our AI's accuracy.")}
                            className="text-sm text-gray-500 font-bold hover:text-red-500 transition-all underline underline-offset-4 decoration-gray-200 hover:decoration-red-200"
                        >
                            Report incorrect diagnosis
                        </button>
                        <div className="flex gap-3">
                            <Button variant="secondary" onClick={() => navigate('/dashboard')}>{t('common.back_to_dashboard')}</Button>
                            <Button className="bg-primary hover:bg-primary-dark" onClick={() => window.print()}>Print / Save Result</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DiagnosisResults;
