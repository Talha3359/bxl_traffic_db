'use client';

import Hero from "@/components/Hero";
import Link from "next/link";
import { Database, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslation } from "@/lib/translations";

export default function Home() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    const popularDatasets = [
        {
            title: "GTFS Realtime",
            description: "Real-time data for STIB-MIVB network. Includes trip updates, vehicle positions, and service alerts.",
            theme: t.transport,
            updated: t.today,
            downloads: "1.2k"
        },
        {
            title: "Network Lines",
            description: "Complete list of all metro, tram, and bus lines in the STIB-MIVB network with route information.",
            theme: t.mobility,
            updated: t.yesterday,
            downloads: "856"
        },
        {
            title: "Stop Points",
            description: "Geographic coordinates and information for all stops in the Brussels public transport network.",
            theme: t.transport,
            updated: `2 ${t.daysAgo}`,
            downloads: "743"
        },
        {
            title: "Service Alerts",
            description: "Real-time service disruptions, planned maintenance, and network status updates.",
            theme: t.transport,
            updated: t.today,
            downloads: "612"
        },
        {
            title: "Vehicle Positions",
            description: "Live GPS positions of all vehicles operating on the STIB-MIVB network.",
            theme: t.mobility,
            updated: t.today,
            downloads: "1.5k"
        },
        {
            title: "Schedule Data",
            description: "Timetables and schedule information for all routes and stops in GTFS format.",
            theme: t.transport,
            updated: t.weekAgo,
            downloads: "923"
        }
    ];

    const themes = [
        { name: t.transport, count: 12, color: "bg-blue-100 text-blue-700" },
        { name: t.mobility, count: 8, color: "bg-green-100 text-green-700" },
        { name: t.infrastructure, count: 5, color: "bg-purple-100 text-purple-700" },
        { name: t.environment, count: 3, color: "bg-yellow-100 text-yellow-700" }
    ];

    return (
        <div className="flex flex-col">
            <Hero />

            {/* Popular Datasets Section */}
            <section className="container mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <TrendingUp className="w-8 h-8 text-primary" />
                        {t.popularDatasets}
                    </h2>
                    <Link href="/explore" className="text-primary hover:underline font-medium">
                        {t.viewAll} →
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {popularDatasets.map((dataset, i) => (
                        <div key={i} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow bg-white group">
                            <div className="flex items-start justify-between mb-3">
                                <Database className="w-6 h-6 text-primary" />
                                <span className={`text-xs px-2 py-1 rounded ${dataset.theme === t.transport ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                    {dataset.theme}
                                </span>
                            </div>
                            <Link href="#" className="text-xl font-bold text-primary hover:underline mb-2 block group-hover:text-secondary transition-colors">
                                {dataset.title}
                            </Link>
                            <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                                {dataset.description}
                            </p>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>{t.updated}: {dataset.updated}</span>
                                <span>↓ {dataset.downloads}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Themes Section */}
            <section className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">{t.browseByTheme}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {themes.map((theme, i) => (
                            <Link
                                key={i}
                                href="/explore"
                                className={`${theme.color} rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer`}
                            >
                                <h3 className="text-xl font-bold mb-2">{theme.name}</h3>
                                <p className="text-sm opacity-80">{theme.count} {t.datasets}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
