'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import UserRecordsTable from '@/components/UserRecordsTable';
import { Shield, LogOut, Users, Database } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/translations';

interface User {
    id: number;
    email: string;
    name: string;
    created_at: string;
}

export default function AdminDashboard() {
    const router = useRouter();
    const { language } = useLanguage();
    const t = useTranslation(language);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        verifyAdmin();
    }, []);

    const verifyAdmin = async () => {
        try {
            const response = await fetch('/api/admin/verify');
            const data = await response.json();

            if (!data.isAdmin) {
                router.push('/admin');
                return;
            }

            setIsAdmin(true);
            fetchUsers();
        } catch (error) {
            console.error('Failed to verify admin:', error);
            router.push('/admin');
        } finally {
            setChecking(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch('/api/admin/users');
            const data = await response.json();

            if (response.ok) {
                setUsers(data.users);
            } else {
                console.error('Failed to fetch users:', data.error);
            }
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/admin/logout', { method: 'POST' });
            router.push('/admin');
            router.refresh();
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    };

    if (checking) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Verifying admin access...</p>
                </div>
            </div>
        );
    }

    if (!isAdmin) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
            {/* Header */}
            <div className="bg-white shadow-md border-b border-gray-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 flex items-center justify-center">
                                <img
                                    src="/admin-logo.png"
                                    alt="Admin Dashboard"
                                    className="h-12 w-12 object-contain"
                                />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{t.adminDashboard}</h1>
                                <p className="text-sm text-gray-500">bxltrafficdb Management Portal</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
                        >
                            <LogOut className="w-4 h-4" />
                            {t.logout}
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">{t.totalUsers}</p>
                                <p className="text-3xl font-bold text-gray-900 mt-1">{users.length}</p>
                            </div>
                            <Users className="h-12 w-12 text-purple-500 opacity-50" />
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">{t.database}</p>
                                <p className="text-lg font-bold text-gray-900 mt-1">SQLite</p>
                            </div>
                            <Database className="h-12 w-12 text-pink-500 opacity-50" />
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">{t.adminStatus}</p>
                                <p className="text-lg font-bold text-green-600 mt-1">{t.active}</p>
                            </div>
                            <Shield className="h-12 w-12 text-blue-500 opacity-50" />
                        </div>
                    </div>
                </div>

                {/* User Records Table */}
                <UserRecordsTable users={users} loading={loading} />
            </div>
        </div>
    );
}
