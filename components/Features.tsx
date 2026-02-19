'use client';

import { FiZap, FiShield, FiUsers, FiTrendingUp, FiClock, FiSmartphone } from 'react-icons/fi';

const features = [
  {
    icon: FiZap,
    title: 'Lightning Fast',
    description: 'Built for speed with cutting-edge technology. Experience blazing-fast performance.',
  },
  {
    icon: FiShield,
    title: 'Secure & Private',
    description: 'Enterprise-grade security with end-to-end encryption. Your data is safe with us.',
  },
  {
    icon: FiUsers,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time collaboration tools and shared workspaces.',
  },
  {
    icon: FiTrendingUp,
    title: 'Analytics & Insights',
    description: 'Make data-driven decisions with powerful analytics and detailed reports.',
  },
  {
    icon: FiClock,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to help you whenever you need assistance.',
  },
  {
    icon: FiSmartphone,
    title: 'Mobile Ready',
    description: 'Access your workspace anywhere, anytime with our responsive mobile apps.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help you work smarter, not harder.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                  <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
