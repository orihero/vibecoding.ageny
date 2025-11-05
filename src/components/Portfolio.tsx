'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Pill from './ui/Pill';
import Button3D from './ui/Button3D';

export default function Portfolio() {
  return (
    <section className="relative bg-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-20 text-center">
          {/* Section Tag */}
          <div className="mb-8">
            <div className="inline-flex items-center">
              <Pill>• Portfolio</Pill>
            </div>
          </div>

          {/* Main Title */}
          <div className="mb-8">
            <h2 className="text-4xl md:text-6xl font-bold text-white font-dm-sans leading-tight mb-4">
              Our Selected Projects
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 font-dm-sans">
              That Propel Your Website.
            </p>
          </div>

          {/* Description */}
          <div className="mb-12">
            <p className="text-lg text-gray-300 font-dm-sans max-w-3xl mx-auto">
              Explore our curated work, showcasing collaborations with visionary clients across diverse industries.
            </p>
          </div>

          {/* Call-to-Action Button */}
          <div className="mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button3D className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-2xl shadow-blue-500/30">
                View Portfolio
              </Button3D>
            </motion.div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Left gradient shape */}
          <div className="absolute -left-32 top-1/4 w-96 h-96 bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-full blur-3xl"></div>
          
          {/* Right gradient shape */}
          <div className="absolute -right-32 top-1/3 w-96 h-96 bg-gradient-to-bl from-blue-900/20 to-purple-900/20 rounded-full blur-3xl"></div>
          
          {/* Small white dot */}
          <div className="absolute left-1/4 top-1/3 w-2 h-2 bg-white rounded-full opacity-60"></div>
        </div>

        {/* Image Preview Section */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Image Frame */}
            <div className="relative bg-gray-900 rounded-2xl p-4 shadow-2xl border border-gray-800">
              {/* Image placeholder - you can replace this with actual portfolio images */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl h-96 flex items-center justify-center overflow-hidden">
                {/* Mock portfolio image content */}
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Portfolio Preview</h3>
                  <p className="text-gray-400">Click "View Portfolio" to see our complete work</p>
                </div>
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-3xl blur-2xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

