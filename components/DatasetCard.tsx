import Link from 'next/link';
import { FileText } from 'lucide-react';

interface DatasetCardProps {
    title: string;
    description: string;
    theme: string;
    updated: string;
    downloads: string;
}

export default function DatasetCard({ title, description, theme, updated, downloads }: DatasetCardProps) {
    return (
        <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
            <div className="flex items-start justify-between">
                <div className="flex-grow">
                    <Link href="#" className="text-xl font-bold text-primary hover:underline mb-2 block">
                        {title}
                    </Link>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                        {description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                            <FileText className="w-4 h-4 mr-1" />
                            Dataset
                        </span>
                        <span>Updated: {updated}</span>
                        <span>Downloads: {downloads}</span>
                    </div>
                </div>
                <div className="ml-4">
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                        {theme}
                    </span>
                </div>
            </div>
        </div>
    );
}
