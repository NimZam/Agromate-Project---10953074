import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Search, 
    Filter, 
    Download, 
    ChevronDown, 
    ExternalLink,
    Clock,
    User,
    ClipboardList,
    Image as ImageIcon
} from 'lucide-react';
import { adminService } from '../../services/api';
import { exportToCSV } from '../../utils/exportUtils';

const PredictionsTable = () => {
    const [predictions, setPredictions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await adminService.getAllPredictions();
                setPredictions(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleExport = () => {
        exportToCSV(filteredData, `agromate_scans_${new Date().toISOString().split('T')[0]}.csv`);
    };

    const handleClearHistory = async () => {
        if (window.confirm("ARE YOU SURE? This will permanently delete all AI diagnostic records from the system. This action cannot be undone.")) {
            try {
                await adminService.clearPredictions();
                setPredictions([]);
            } catch (err) {
                alert("Failed to clear history");
            }
        }
    };

    const filteredData = predictions.filter(p => {
        const matchesSearch = (p.diseaseName || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                             (p.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'All' || p.diseaseName === filter;
        return matchesSearch && matchesFilter;
    });

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900 border-t border-emerald-500/20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-24 selection:bg-emerald-500/30">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                            <ClipboardList className="text-emerald-500" />
                            Global Scan Intelligence
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Review and audit every AI diagnosis performed on the platform
                        </p>
                    </div>
                    <button 
                        onClick={handleClearHistory}
                        className="px-6 py-2.5 bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-black hover:bg-red-500 hover:text-white transition-all rounded-xl shadow-sm active:scale-95"
                    >
                        Clear All History
                    </button>
                </div>

                {/* Filters Row */}
                <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="relative flex-1 min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text"
                            placeholder="Search by disease or farmer name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none w-full text-slate-900 dark:text-white font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="text-slate-400" size={18} />
                        <select 
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-800/50 border-none rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer"
                        >
                            <option>All Disases</option>
                            <option>Healthy</option>
                            <option>Rice Blast</option>
                            <option>Brown Spot</option>
                            <option>Bacterial Leaf Blight</option>
                        </select>
                    </div>
                    <button 
                        onClick={handleExport}
                        className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-500 hover:border-emerald-500/50 transition-all rounded-xl shadow-sm active:scale-95"
                    >
                        <Download size={18} />
                        Export CSV
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                                <tr>
                                    <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Diagnosis Image</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Analysis Result</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Farmer Identity</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">AI Confidence</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                <AnimatePresence mode='popLayout'>
                                    {filteredData.map((p, i) => (
                                        <motion.tr 
                                            key={p._id}
                                            layout
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="group hover:bg-emerald-500/[0.02] transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="relative h-14 w-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 shadow-sm transition-transform group-hover:scale-105">
                                                    <img 
                                                        src={`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}${p.imageUrl}`} 
                                                        alt={p.diseaseName} 
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/200x120?text=No+Image'; }}
                                                    />
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <ExternalLink size={16} className="text-white" />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className={`text-sm font-black ${
                                                        p.diseaseName === 'Healthy' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'
                                                    }`}>
                                                        {p.diseaseName}
                                                    </p>
                                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight mt-0.5 italic">
                                                        {p.scientificName || 'Botanical data N/A'}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold border border-slate-200 dark:border-slate-700">
                                                        {p.user?.name?.charAt(0) || <User size={16} />}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                                                            {p.user?.name || 'Guest Farmer'}
                                                        </p>
                                                        <p className="text-[10px] font-medium text-slate-500">
                                                            {p.user?.email || 'Public Diagnosis'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 max-w-[80px] h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${p.confidence * 100}%` }}
                                                            className={`h-full ${p.confidence > 0.8 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                                                        />
                                                    </div>
                                                    <span className="text-xs font-black text-slate-600 dark:text-slate-400">
                                                        {(p.confidence * 100).toFixed(0)}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-black uppercase tabular-nums">
                                                    <Clock size={12} className="text-emerald-500" />
                                                    {new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                                {filteredData.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
                                                    <ClipboardList size={40} />
                                                </div>
                                                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No records matching your filters</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Data Summary */}
                    <div className="p-6 bg-slate-50/50 dark:bg-emerald-500/[0.02] border-t border-slate-100 dark:border-slate-800 flex items-center justify-between font-bold text-[11px] text-slate-400 uppercase tracking-widest">
                        <p>Total Records: {filteredData.length}</p>
                        <div className="flex items-center gap-3">
                            <span className="text-emerald-500">Data Source: Local MongoDB Instance</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PredictionsTable;
