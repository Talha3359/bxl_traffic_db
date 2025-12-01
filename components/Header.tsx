'use client';

import Link from 'next/link';
import { LogIn, UserPlus, LogOut, User, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/translations';

interface User {
    id: number;
    email: string;
    name: string;
}

export default function Header() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const { language } = useLanguage();
    const t = useTranslation(language);

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const response = await fetch('/api/auth/me');
            const data = await response.json();
            setUser(data.user);
        } catch (error) {
            console.error('Failed to fetch user:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            setUser(null);
            window.location.href = '/';
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <img src="/logo.png" alt="bxltrafficdb" className="h-10 w-auto" />
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    <Link href="/" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        {t.home}
                    </Link>
                    <Link href="/explore" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        {t.data}
                    </Link>
                    <Link href="/pricing" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        Pricing
                    </Link>
                    <Link href="/api" className="text-gray-600 hover:text-primary font-medium transition-colors">
                        {t.api}
                    </Link>
                    <LanguageSelector />
                    <Link href="/admin" className="flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium transition-colors">
                        <Shield className="w-4 h-4" />
                        {t.adminPanel}
                    </Link>
                </nav>

                <div className="flex items-center space-x-4">
                    {loading ? (
                        <div className="h-10 w-32 bg-gray-200 animate-pulse rounded-md"></div>
                    ) : user ? (
                        <>
                            <div className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-md">
                                <User className="w-4 h-4" />
                                <span className="hidden sm:inline font-medium">{user.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">{t.logout}</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="flex items-center gap-2 px-4 py-2 text-primary border border-primary rounded-md hover:bg-primary hover:text-white transition-colors"
                            >
                                <LogIn className="w-4 h-4" />
                                <span className="hidden sm:inline">{t.login}</span>
                            </Link>

                            <Link
                                href="/signup"
                                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors"
                            >
                                <UserPlus className="w-4 h-4" />
                                <span className="hidden sm:inline">{t.signup}</span>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
