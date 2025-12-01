'use client';

import { Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/translations';
import { useState } from 'react';

export default function PricingPage() {
    const { language } = useLanguage();
    const t = useTranslation(language);
    const [loading, setLoading] = useState<string | null>(null);

    const handleCheckout = async (planName: string, priceId: string) => {
        setLoading(planName);
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ planName, priceId }),
            });

            const data = await response.json();

            if (data.url) {
                // Redirect to Stripe Checkout
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to initiate checkout. Please try again.');
            setLoading(null);
        }
    };

    const pricingPlans = [
        {
            name: 'Free',
            price: '€0',
            period: '/month',
            description: 'Perfect for students and researchers exploring Brussels transit data',
            features: [
                'Network Lines dataset',
                'Stop Points dataset',
                'Schedule Data (GTFS)',
                'Basic API access (100 calls/day)',
                'Community support',
                'Monthly data updates'
            ],
            buttonText: 'Get Started',
            buttonAction: () => window.location.href = '/signup',
            popular: false,
            color: 'border-gray-200'
        },
        {
            name: 'Pro',
            price: '€49',
            period: '/month',
            priceId: 'price_pro_monthly', // This would be your actual Stripe Price ID
            description: 'For developers building real-time transit applications',
            features: [
                'Everything in Free',
                'GTFS Realtime data',
                'Service Alerts (real-time)',
                'Enhanced API access (10,000 calls/day)',
                'Email support',
                'Real-time data updates',
                'Historical data access (6 months)'
            ],
            buttonText: 'Subscribe Now',
            buttonAction: function () { handleCheckout(this.name, this.priceId!) },
            popular: true,
            color: 'border-primary ring-2 ring-primary'
        },
        {
            name: 'Enterprise',
            price: '€199',
            period: '/month',
            priceId: 'price_enterprise_monthly', // This would be your actual Stripe Price ID
            description: 'For organizations requiring comprehensive transit data solutions',
            features: [
                'Everything in Pro',
                'Vehicle Positions (live GPS)',
                'Unlimited API access',
                'Priority support (24/7)',
                'Custom data feeds',
                'Historical data access (unlimited)',
                'SLA guarantee',
                'Dedicated account manager'
            ],
            buttonText: 'Subscribe Now',
            buttonAction: function () { handleCheckout(this.name, this.priceId!) },
            popular: false,
            color: 'border-gray-200'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        Choose Your Plan
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Access Brussels transit data with flexible pricing options. Start free or upgrade for real-time data and advanced features.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {pricingPlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-white rounded-2xl shadow-lg p-8 ${plan.color} border-2 transition-all hover:shadow-2xl ${plan.popular ? 'transform md:-translate-y-4' : ''
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-gray-600 text-sm min-h-[40px]">{plan.description}</p>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-baseline">
                                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-600 ml-2">{plan.period}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => plan.buttonAction()}
                                disabled={loading === plan.name}
                                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all mb-8 ${plan.popular
                                    ? 'bg-primary text-white hover:bg-secondary shadow-md hover:shadow-lg'
                                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {loading === plan.name ? 'Processing...' : plan.buttonText}
                            </button>

                            <div className="space-y-4">
                                <p className="text-sm font-semibold text-gray-900 mb-3">What's included:</p>
                                {plan.features.map((feature, featureIndex) => (
                                    <div key={featureIndex} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg p-6 shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Can I upgrade or downgrade my plan?
                            </h3>
                            <p className="text-gray-600">
                                Yes, you can change your plan at any time. Changes will be reflected in your next billing cycle.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                What payment methods do you accept?
                            </h3>
                            <p className="text-gray-600">
                                We accept all major credit cards, debit cards, and other payment methods through Stripe.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Is there a free trial for paid plans?
                            </h3>
                            <p className="text-gray-600">
                                The Free plan is available indefinitely. For paid plans, contact our sales team for trial options.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
