'use client';

import Divider from './Divider';
import InfiniteSlider from './InfiniteSlider';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Content */}
          <div className="text-white">
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <span className="bg-blue-500 text-white px-3 py-1 rounded text-sm font-medium mr-4">
                  NEW
                </span>
                <span className="text-lg font-dm-sans">No. 1 Studio of 2025</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-regular text-white mb-6 leading-tight font-dm-sans">
                Your Startup-Friendly AI & Creative Coding Agency
              </h1>

              <p className="text-lg text-gray-300 mb-8 max-w-2xl font-dm-sans">
                We&apos;re a global development agency blending AI, automation, and creative coding to build apps, platforms, and digital experiences that scale fast.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                className="px-8 py-4 rounded-lg font-medium transition-colors font-dm-sans"
                style={{ 
                  backgroundColor: '#efeeec',
                  color: '#000'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#d4d3d0';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#efeeec';
                }}
              >
                🚀 Build With Us
              </button>
              <button 
                className="text-white px-8 py-4 rounded-lg font-medium transition-colors font-dm-sans"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                }}
              >
                What is Landin?
              </button>
            </div>

            {/* Divider */}
            <div className="flex justify-start mb-8">
              <div className="w-full max-w-[400px]">
                <Divider variant="gradient" />
              </div>
            </div>

            {/* Client Logos */}
            <div className="flex justify-start">
              <div className="w-full max-w-[400px]">
                <InfiniteSlider className="opacity-60">
                  <div className="text-lg font-medium font-dm-sans">LOGO IPSUM</div>
                  <div className="text-lg font-medium font-dm-sans">IPSUM</div>
                  <div className="text-lg font-medium font-dm-sans">COMPANY</div>
                  <div className="text-lg font-medium font-dm-sans">BRAND</div>
                  <div className="text-lg font-medium font-dm-sans">CORP</div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                  </div>
                </InfiniteSlider>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
