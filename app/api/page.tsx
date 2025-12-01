'use client';

import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronRight, Terminal } from 'lucide-react';

export default function ApiPage() {
    const [activeTab, setActiveTab] = useState('realtime');
    const [copied, setCopied] = useState(false);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const endpoints = [
        {
            id: 'realtime',
            method: 'GET',
            path: '/api/v1/gtfs/realtime',
            title: 'Real-time Vehicle Positions',
            description: 'Get live positions of all vehicles currently operating on the network.',
            response: {
                header: {
                    gtfs_realtime_version: "2.0",
                    incrementality: "FULL_DATASET",
                    timestamp: "1716987452"
                },
                entity: [
                    {
                        id: "vehicle_8201",
                        vehicle: {
                            trip: {
                                trip_id: "1145829302",
                                start_time: "14:30:00",
                                start_date: "20240529",
                                route_id: "1"
                            },
                            position: {
                                latitude: 50.8467,
                                longitude: 4.3528,
                                bearing: 120.5,
                                speed: 35.2
                            },
                            current_stop_sequence: 12,
                            current_status: "IN_TRANSIT_TO",
                            timestamp: "1716987450",
                            vehicle: {
                                id: "8201",
                                label: "Metro 1 - Gare de l'Ouest"
                            }
                        }
                    },
                    {
                        id: "vehicle_9052",
                        vehicle: {
                            trip: {
                                trip_id: "1145829445",
                                start_time: "14:35:00",
                                start_date: "20240529",
                                route_id: "5"
                            },
                            position: {
                                latitude: 50.8359,
                                longitude: 4.3892,
                                bearing: 270.0,
                                speed: 0.0
                            },
                            current_stop_sequence: 5,
                            current_status: "STOPPED_AT",
                            timestamp: "1716987451",
                            vehicle: {
                                id: "9052",
                                label: "Metro 5 - Erasme"
                            }
                        }
                    }
                ]
            }
        },
        {
            id: 'lines',
            method: 'GET',
            path: '/api/v1/network/lines',
            title: 'Network Lines',
            description: 'Retrieve a list of all active lines in the STIB-MIVB network.',
            response: {
                data: [
                    {
                        id: "1",
                        short_name: "1",
                        long_name: "GARE DE L'OUEST - STOCKEL",
                        mode: "metro",
                        color: "#C4008F",
                        text_color: "#FFFFFF"
                    },
                    {
                        id: "2",
                        short_name: "2",
                        long_name: "SIMONIS - ELISABETH",
                        mode: "metro",
                        color: "#F57000",
                        text_color: "#FFFFFF"
                    },
                    {
                        id: "81",
                        short_name: "81",
                        long_name: "MARIUS RENARD - MONTGOMERY",
                        mode: "tram",
                        color: "#76C043",
                        text_color: "#FFFFFF"
                    },
                    {
                        id: "95",
                        short_name: "95",
                        long_name: "GRAND-PLACE - WIENER",
                        mode: "bus",
                        color: "#888888",
                        text_color: "#FFFFFF"
                    }
                ],
                meta: {
                    total_count: 84,
                    page: 1,
                    per_page: 20
                }
            }
        },
        {
            id: 'stops',
            method: 'GET',
            path: '/api/v1/network/stops/{stop_id}',
            title: 'Stop Details',
            description: 'Get detailed information about a specific stop, including location and wheelchair accessibility.',
            response: {
                data: {
                    id: "8022",
                    code: "8022",
                    name: "DE BROUCKERE",
                    location: {
                        lat: 50.8502,
                        lon: 4.3525
                    },
                    zone_id: "1",
                    wheelchair_boarding: 1,
                    lines: ["1", "5", "29", "66", "71"],
                    features: {
                        escalator: true,
                        elevator: true,
                        ticket_machine: true
                    }
                }
            }
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">API Documentation</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Integrate Brussels transport data into your applications with our robust and reliable API.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
                            <h3 className="font-semibold text-gray-900 mb-4 px-2">Endpoints</h3>
                            <nav className="space-y-1">
                                {endpoints.map((endpoint) => (
                                    <button
                                        key={endpoint.id}
                                        onClick={() => setActiveTab(endpoint.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === endpoint.id
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${endpoint.method === 'GET' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                                            }`}>
                                            {endpoint.method}
                                        </span>
                                        {endpoint.title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {endpoints.map((endpoint) => (
                            <div
                                key={endpoint.id}
                                className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 ${activeTab === endpoint.id ? 'block' : 'hidden'
                                    }`}
                            >
                                <div className="p-6 border-b border-gray-100">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-2.5 py-1 rounded-md bg-blue-100 text-blue-700 text-sm font-bold">
                                            {endpoint.method}
                                        </span>
                                        <code className="text-lg font-mono text-gray-800 bg-gray-100 px-2 py-0.5 rounded">
                                            {endpoint.path}
                                        </code>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{endpoint.title}</h2>
                                    <p className="text-gray-600">{endpoint.description}</p>
                                </div>

                                <div className="p-6 bg-gray-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                            <Terminal className="w-4 h-4" />
                                            Example Response
                                        </h3>
                                        <button
                                            onClick={() => handleCopy(JSON.stringify(endpoint.response, null, 2))}
                                            className="text-xs flex items-center gap-1 text-gray-500 hover:text-primary transition-colors"
                                        >
                                            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                            {copied ? 'Copied!' : 'Copy JSON'}
                                        </button>
                                    </div>
                                    <div className="relative group">
                                        <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed shadow-inner">
                                            <code>{JSON.stringify(endpoint.response, null, 2)}</code>
                                        </pre>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Authentication Section */}
                        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Authentication</h2>
                            <p className="text-gray-600 mb-4">
                                All API requests require an API key to be included in the header. You can obtain an API key by signing up for a Pro or Enterprise plan.
                            </p>
                            <div className="bg-gray-900 rounded-lg p-4">
                                <code className="text-green-400 font-mono text-sm">
                                    Authorization: Bearer YOUR_API_KEY
                                </code>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
