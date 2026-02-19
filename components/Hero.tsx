'use client';

import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-white min-h-screen flex items-center">
      <div className="container-custom py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Transform Your Business with{' '}
            <span className="text-primary-600">Viably</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            The all-in-one platform to streamline your workflow, boost productivity, 
            and scale your business effortlessly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Get Started <FiArrowRight className="ml-2" />
            </a>
            
            <a 
              href="#features" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-600 bg-white hover:bg-gray-50 rounded-lg transition-colors border-2 border-primary-600"
            >
              Learn More
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-primary-600">✓</span> No credit card required
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary-600">✓</span> 14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary-600">✓</span> Cancel anytime
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full filter blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
    </section>
  );
}
