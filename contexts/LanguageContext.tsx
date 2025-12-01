'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'fr' | 'nl' | 'de' | 'es' | 'it' | 'pt' | 'ru' | 'zh' | 'ja' | 'ko' | 'ar' | 'hi' | 'tr' | 'pl' | 'sv' | 'no' | 'da' | 'fi' | 'el';

export const languages = [
    { code: 'en' as Language, name: 'English', nativeName: 'English' },
    { code: 'fr' as Language, name: 'French', nativeName: 'Français' },
    { code: 'nl' as Language, name: 'Dutch', nativeName: 'Nederlands' },
    { code: 'de' as Language, name: 'German', nativeName: 'Deutsch' },
    { code: 'es' as Language, name: 'Spanish', nativeName: 'Español' },
    { code: 'it' as Language, name: 'Italian', nativeName: 'Italiano' },
    { code: 'pt' as Language, name: 'Portuguese', nativeName: 'Português' },
    { code: 'ru' as Language, name: 'Russian', nativeName: 'Русский' },
    { code: 'zh' as Language, name: 'Chinese', nativeName: '中文' },
    { code: 'ja' as Language, name: 'Japanese', nativeName: '日本語' },
    { code: 'ko' as Language, name: 'Korean', nativeName: '한국어' },
    { code: 'ar' as Language, name: 'Arabic', nativeName: 'العربية' },
    { code: 'hi' as Language, name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'tr' as Language, name: 'Turkish', nativeName: 'Türkçe' },
    { code: 'pl' as Language, name: 'Polish', nativeName: 'Polski' },
    { code: 'sv' as Language, name: 'Swedish', nativeName: 'Svenska' },
    { code: 'no' as Language, name: 'Norwegian', nativeName: 'Norsk' },
    { code: 'da' as Language, name: 'Danish', nativeName: 'Dansk' },
    { code: 'fi' as Language, name: 'Finnish', nativeName: 'Suomi' },
    { code: 'el' as Language, name: 'Greek', nativeName: 'Ελληνικά' },
];

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>('en');

    useEffect(() => {
        // Only access localStorage on client side after mount
        if (typeof window !== 'undefined') {
            const savedLanguage = localStorage.getItem('language') as Language;
            if (savedLanguage && languages.find(l => l.code === savedLanguage)) {
                setLanguageState(savedLanguage);
            }
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        if (typeof window !== 'undefined') {
            localStorage.setItem('language', lang);
        }
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
