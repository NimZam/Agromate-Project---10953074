import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Users, 
    ShieldAlert, 
    TrendingUp, 
    Activity,
    CheckCircle2,
    AlertCircle,
    LayoutDashboard,
    Zap
} from 'lucide-react';
import { 
    PieChart, 
    Pie, 
    Cell, 
    ResponsiveContainer, 
    Tooltip, 
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from 'recharts';
import { io } from 'socket.io-client';
import { adminService } from '../../services/api';

const AdminDashboard = () => {
    const [data, setData] = useState({
        stats: { totalUsers: 0, totalPredictions: 0, healthyRatio: 0, systemAlerts: 0 },
        diseaseDistribution: [],
        trends: [],
        recentPredictions: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLive, setIsLive] = useState(false);
    const socketRef = useRef();

    const fetchStats = async (isSilent = false) => {
        if (!isSilent) {
            setLoading(true);
            setError(null);
        }
        try {
            const res = await adminService.getStats();
            setData(res);
        } catch (err) {
            console.error("Failed to fetch admin stats", err);
            setError(err.response?.data?.message || "Connection to Admin API failed. Ensure you are logged in as an administrator.");
        } finally {
            if (!isSilent) setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        // Socket logic for real-time updates
        const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
        socketRef.current = io(socketUrl, {
            transports: ['websocket', 'polling'],
            reconnectionAttempts: 5
        });

        socketRef.current.on('connect', () => {
            setIsLive(true);
            console.log('Connected to real-time sync server');
            fetchStats(true); // Sync on every reconnect
        });

        socketRef.current.on('new_prediction', (newPred) => {
            console.log('New scan detected! Syncing dashboard...', newPred);
            
            // 1. Instant UI Update: Add to the table and increment counters immediately
            setData(prev => ({
                ...prev,
                recentPredictions: [newPred, ...prev.recentPredictions.slice(0, 9)],
                stats: {
                    ...prev.stats,
                    totalPredictions: (prev.stats.totalPredictions || 0) + 1
                }
            }));

            // 2. Background Sync: Refresh aggregated charts (Pie/Bar) and complex stats
            fetchStats(true);
        });

        socketRef.current.on('disconnect', () => {
            setIsLive(false);
        });

        return () => {
            if (socketRef.current) socketRef.current.disconnect();
        };
    }, []);

    const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899', '#84cc16'];

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900 border-t border-emerald-500/20">
            <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-emerald-500"></div>
                <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500 animate-pulse" size={24} />
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-24 selection:bg-emerald-500/30">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                <LayoutDashboard className="text-emerald-500" />
                                Admin Command Center
                            </h1>
                            <AnimatePresence>
                                {isLive && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest"
                                    >
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                        </span>
                                        Live Sync
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Monitoring global rice crop health in real-time
                        </p>
                    </div>
                    <button 
                        onClick={() => fetchStats()} 
                        className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 hover:text-emerald-500 transition-colors shadow-sm"
                    >
                        Manual Refresh
                    </button>
                </div>

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-medium flex items-center gap-3"
                    >
                        <AlertCircle size={18} />
                        {error}
                    </motion.div>
                )}

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Users', value: data.stats.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                        { label: 'Global Diagnoses', value: data.stats.totalPredictions, icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                        { label: 'Healthy Ratio', value: `${data.stats.healthyRatio}%`, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
                        { label: 'System Alerts', value: data.stats.systemAlerts, icon: ShieldAlert, color: 'text-amber-500', bg: 'bg-amber-500/10', sub: 'High-risk detections (24h)' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-xl hover:shadow-emerald-500/5"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                        {stat.label}
                                    </p>
                                    <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
                                        {stat.value}
                                    </h3>
                                    {stat.sub && (
                                        <p className="text-[10px] text-slate-500 mt-1 font-medium italic">
                                            {stat.sub}
                                        </p>
                                    )}
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bg} ring-1 ring-inset ring-black/5`}>
                                    <stat.icon size={22} className={stat.color} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Disease Distribution */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800"
                    >
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
                            Disease Distribution
                        </h3>
                        <div className="h-[300px] w-full">
                            {data.diseaseDistribution.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={data.diseaseDistribution}
                                            innerRadius={70}
                                            outerRadius={90}
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {data.diseaseDistribution.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Legend verticalAlign="bottom" height={36}/>
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-slate-500 text-sm font-medium">
                                    No scanning data yet
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Weekly Activity */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800"
                    >
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                             <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
                            7-Day Scan Velocity
                        </h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data.trends}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                                    <Tooltip 
                                        cursor={{ fill: 'rgba(16, 185, 129, 0.05)' }}
                                        contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                                    />
                                    <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} barSize={32} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>

                {/* Recent Activity Table */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                            Live Activity Feed
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Farmer</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Detected</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Confidence</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {data.recentPredictions.map((pred, i) => (
                                    <motion.tr 
                                        key={pred._id} 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="hover:bg-slate-50/50 dark:hover:bg-emerald-500/[0.02] transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-emerald-500/20">
                                                    {pred.user?.name?.charAt(0) || 'G'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                                                        {pred.user?.name || 'Guest Farmer'}
                                                    </p>
                                                    <p className="text-[10px] font-medium text-slate-500">
                                                        {pred.user?.email || 'Public Upload'}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-sm font-black ${pred.diseaseName === 'Healthy' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                                                {pred.diseaseName}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-black text-slate-500 tabular-nums">
                                                    {(pred.confidence * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {pred.diseaseName === 'Healthy' ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase">
                                                    <CheckCircle2 size={12} />
                                                    Safe
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/10 text-red-500 text-[10px] font-black uppercase">
                                                    <AlertCircle size={12} />
                                                    Critical
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-[11px] font-bold text-slate-500 tabular-nums uppercase">
                                            {new Date(pred.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
