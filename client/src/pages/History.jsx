import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Calendar, Eye, ChevronLeft, ChevronRight, FileDown, Loader2, AlertCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { diseaseService } from '../services/api';

const History = () => {
    const navigate = useNavigate();
    const [records, setRecords] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        setIsLoading(true);
        try {
            const response = await diseaseService.getHistory();
            if (response.success) {
                setRecords(response.data);
            }
        } catch (err) {
            setError('Failed to load history data.');
            // Error handled by UI state
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Healthy': return 'success';
            case 'Warning': return 'warning';
            case 'Action Needed': return 'danger';
            default: return 'info';
        }
    };

    const filteredRecords = records.filter(record =>
        record.diseaseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record._id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-accent mb-2">Paddy Health History</h1>
                    <p className="text-gray-500 italic">Manage and review your past rice crop disease analyses.</p>
                </div>
                <Button className="gap-2 bg-white text-accent border border-gray-200 hover:bg-gray-50 shadow-none" onClick={() => window.print()}>
                    <FileDown className="w-4 h-4" /> Export Report
                </Button>
            </header>

            {/* Filters */}
            <Card className="mb-8 p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by Disease Name or Analysis ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>
                </div>
            </Card>

            {/* History Table */}
            <Card className="p-0 overflow-hidden" hover={false}>
                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="w-10 h-10 animate-spin text-primary" />
                        </div>
                    ) : error ? (
                        <div className="flex flex-col items-center py-20 text-danger">
                            <AlertCircle className="w-12 h-12 mb-2" />
                            <p>{error}</p>
                            <Button variant="ghost" className="mt-4" onClick={fetchHistory}>Retry</Button>
                        </div>
                    ) : filteredRecords.length > 0 ? (
                        <table className="w-full text-left">
                            <thead className="bg-secondary/30 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Image</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Disease Name</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-center">Confidence</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-center">Date Detected</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-center">Status</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredRecords.map((record) => (
                                    <tr key={record._id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50 flex-shrink-0">
                                                <img 
                                                    src={`http://localhost:5000${record.imageUrl}`} 
                                                    alt={record.diseaseName} 
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = '/assets/images/placeholder-leaf.png';
                                                    }}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-accent text-sm">{record.diseaseName}</p>
                                            <p className="text-[10px] text-gray-400 font-medium">ID: #{record._id.substring(0, 8).toUpperCase()}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col items-center max-w-[120px] mx-auto">
                                                <div className="flex justify-between w-full mb-1">
                                                    <span className="text-[10px] font-bold text-accent">{Math.round(record.confidence * 100)}%</span>
                                                </div>
                                                <ProgressBar value={record.confidence * 100} size="sm" color={record.status === 'Healthy' ? 'success' : record.status === 'Warning' ? 'warning' : 'danger'} />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <p className="text-xs font-bold text-accent">{new Date(record.createdAt).toLocaleDateString()}</p>
                                            <p className="text-[10px] text-gray-400">{new Date(record.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <Badge variant={getStatusVariant(record.status)}>{record.status}</Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                className="p-2 text-gray-300 hover:text-primary transition-colors"
                                                onClick={() => navigate(`/results/${record._id}`, { state: { prediction: record } })}
                                            >
                                                <Eye className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="py-20 text-center text-gray-400 italic">
                            No records matching your search.
                        </div>
                    )}
                </div>

                {/* Pagination (Static for now) */}
                <div className="px-6 py-4 bg-gray-50/30 flex items-center justify-between border-t border-gray-100">
                    <p className="text-xs text-gray-400">
                        Showing <span className="font-bold text-accent">{filteredRecords.length}</span> results
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-primary disabled:opacity-50" disabled>
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-primary disabled:opacity-50" disabled>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default History;
