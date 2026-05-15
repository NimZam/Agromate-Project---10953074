import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Users, 
    Search, 
    UserPlus, 
    ShieldCheck, 
    ShieldAlert, 
    MoreVertical,
    Mail,
    Calendar,
    Settings,
    UserCheck,
    UserX
} from 'lucide-react';
import { adminService } from '../../services/api';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [updating, setUpdating] = useState(null);
    const [activeMenu, setActiveMenu] = useState(null); // Track which user's 3-dot menu is open

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await adminService.getUsers();
            setUsers(data);
        } catch (err) {
            console.error("Failed to fetch users", err);
        } finally {
            setLoading(false);
        }
    };

    const toggleAdmin = async (userId, isAdmin) => {
        setUpdating(userId);
        setActiveMenu(null);
        try {
            await adminService.updateUserRole(userId, !isAdmin);
            setUsers(users.map(u => u._id === userId ? { ...u, isAdmin: !isAdmin } : u));
        } catch (err) {
            alert("Failed to update role");
        } finally {
            setUpdating(null);
        }
    };

    const deleteUser = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user? This will also remove their prediction history.")) {
            try {
                await adminService.deleteUser(userId);
                setUsers(users.filter(u => u._id !== userId));
            } catch (err) {
                alert(err.response?.data?.message || "Failed to delete user");
            }
        }
        setActiveMenu(null);
    };

    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-emerald-500"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-24">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                            <Users className="text-emerald-500" />
                            User Directory
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Manage platform access and administrative privileges
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input 
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none w-full md:w-64 transition-all text-slate-900 dark:text-white"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/20">
                            <UserPlus size={18} />
                            Invite Admin
                        </button>
                    </div>
                </div>

                {/* Users Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map((user, i) => (
                        <motion.div
                            key={user._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm group hover:border-emerald-500/50 transition-all cursor-default"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center font-bold text-lg ${
                                        user.isAdmin 
                                        ? 'bg-amber-500/20 text-amber-500 border border-amber-500/20' 
                                        : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/20'
                                    }`}>
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                            {user.name}
                                            {user.isAdmin && <ShieldCheck size={16} className="text-amber-500" />}
                                        </h3>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                                            <Mail size={12} />
                                            {user.email}
                                        </div>
                                    </div>
                                </div>
                                <div className="relative">
                                    <button 
                                        onClick={() => setActiveMenu(activeMenu === user._id ? null : user._id)}
                                        className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                                    >
                                        <MoreVertical size={20} />
                                    </button>
                                    
                                    {activeMenu === user._id && (
                                        <>
                                            <div 
                                                className="fixed inset-0 z-10" 
                                                onClick={() => setActiveMenu(null)}
                                            />
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-20 overflow-hidden"
                                            >
                                                <button 
                                                    onClick={() => { alert(`User Email: ${user.email}`); setActiveMenu(null); }}
                                                    className="w-full text-left px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                                                >
                                                    <Mail size={14} /> View Details
                                                </button>
                                                <button 
                                                    onClick={() => deleteUser(user._id)}
                                                    className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 flex items-center gap-2"
                                                >
                                                    <UserX size={14} /> Delete Account
                                                </button>
                                            </motion.div>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5">
                                        <Calendar size={14} /> Registered
                                    </span>
                                    <span className="text-slate-900 dark:text-slate-300 font-medium text-xs">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5">
                                        <Settings size={14} /> Permissions
                                    </span>
                                    <span className={`text-xs font-bold uppercase ${user.isAdmin ? 'text-amber-500' : 'text-emerald-500'}`}>
                                        {user.isAdmin ? 'Administrator' : 'Farmer'}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-3">
                                <button 
                                    onClick={() => toggleAdmin(user._id, user.isAdmin)}
                                    disabled={updating === user._id}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                                        user.isAdmin 
                                        ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20' 
                                        : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                                    }`}
                                >
                                    {updating === user._id ? (
                                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            {user.isAdmin ? <UserX size={16} /> : <UserCheck size={16} />}
                                            {user.isAdmin ? 'Revoke Admin' : 'Make Admin'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
