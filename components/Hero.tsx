'use client';

import { Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/translations';

export default function Hero() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    return (
        <section className="relative bg-primary py-20 text-white">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                    {t.heroTitle}
                </h1>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                    {t.heroDescription}
                </p>

                <div className="max-w-2xl mx-auto relative">
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        className="w-full py-4 px-6 pr-12 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-accent rounded-md hover:bg-opacity-90 transition-colors">
                        <Search className="w-5 h-5 text-white" />
                    </button>
                </div>
            </div>
        </section>
    );
}
