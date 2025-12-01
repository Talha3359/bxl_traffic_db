'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/translations';

export default function Footer() {
    const { language } = useLanguage();
    const t = useTranslation(language);

    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="container mx-auto px-4">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">bxltrafficdb</h3>
                        <p className="text-sm mb-4">
                            {language === 'en' ? 'Your gateway to Brussels public transport open data. Access real-time information, schedules, and network data.' : t.heroDescription}
                        </p>
                        <div className="flex space-x-3">
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-primary transition-colors">
                                <Github className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-sm hover:text-primary transition-colors">
                                    {t.home}
                                </Link>
                            </li>
                            <li>
                                <Link href="/explore" className="text-sm hover:text-primary transition-colors">
                                    {t.data}
                                </Link>
                            </li>
                            <li>
                                <Link href="/api" className="text-sm hover:text-primary transition-colors">
                                    {t.api}
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    {t.about}
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    {t.contact}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    Developer Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    Data Formats
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    Support
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm hover:text-primary transition-colors">
                                    Community
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">{t.contact}</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">
                                    Avenue de la Toison d&apos;Or 15<br />
                                    1050 Brussels, Belgium
                                </span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <span className="text-sm">+32 2 515 2000</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <span className="text-sm">opendata@stib-mivb.be</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-sm text-gray-400 mb-4 md:mb-0">
                            © {new Date().getFullYear()} bxltrafficdb. {t.allRightsReserved}.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                                {t.terms}
                            </Link>
                            <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                                {t.privacy}
                            </Link>
                            <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                                Cookie Policy
                            </Link>
                            <Link href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                                Accessibility
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
