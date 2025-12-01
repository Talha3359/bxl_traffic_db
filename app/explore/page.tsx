import DatasetCard from "@/components/DatasetCard";

const datasets = [
    {
        title: "GTFS Realtime",
        description: "Real-time data for STIB-MIVB network. Includes trip updates, vehicle positions, and service alerts.",
        theme: "Transport",
        updated: "Today",
        downloads: "1.2k"
    },
    {
        title: "Network Lines",
        description: "Complete list of all metro, tram, and bus lines in the STIB-MIVB network with route information.",
        theme: "Mobility",
        updated: "Yesterday",
        downloads: "856"
    },
    {
        title: "Stop Points",
        description: "Geographic coordinates and information for all stops in the Brussels public transport network.",
        theme: "Transport",
        updated: "2 days ago",
        downloads: "743"
    },
    {
        title: "Service Alerts",
        description: "Real-time service disruptions, planned maintenance, and network status updates.",
        theme: "Transport",
        updated: "Today",
        downloads: "612"
    },
    {
        title: "Vehicle Positions",
        description: "Live GPS positions of all vehicles operating on the STIB-MIVB network.",
        theme: "Mobility",
        updated: "Today",
        downloads: "1.5k"
    }
];

export default function Explore() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Data Catalog</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h3 className="font-bold mb-4">Filters</h3>
                        <div className="mb-4">
                            <h4 className="font-medium mb-2">Themes</h4>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="rounded text-primary" />
                                    <span>Transport</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="rounded text-primary" />
                                    <span>Mobility</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="flex-grow">
                    <div className="grid gap-4">
                        {datasets.map((dataset, i) => (
                            <DatasetCard
                                key={i}
                                title={dataset.title}
                                description={dataset.description}
                                theme={dataset.theme}
                                updated={dataset.updated}
                                downloads={dataset.downloads}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
