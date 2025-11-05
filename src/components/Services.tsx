'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Tag from './ui/Tag';
import Image from 'next/image';

export default function Services() {
  return (
    <section className="relative bg-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="/services-office.jpg"
                  alt="Office environment with professional team working"
                  width={600}
                  height={800}
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Section Tag */}
              <div className="mb-8">
                <Tag variant="dark" className="bg-gray-800 text-white">
                  • Our Services
                </Tag>
              </div>

              {/* Main Heading */}
              <div className="mb-8">
                <h2 className="text-4xl md:text-5xl font-bold text-white font-dm-sans leading-tight mb-4">
                  Get{' '}
                  <span className="text-white">High-Quality</span>{' '}
                  <span className="text-gray-400">Clear</span>{' '}
                  <span className="text-white">Services</span>{' '}
                  <span className="text-gray-400">Remotely.</span>
                </h2>
                <p className="text-lg text-gray-300 font-dm-sans leading-relaxed">
                  Discover our range of services designed to elevate your brand and propel your business to next level.
                </p>
              </div>

              {/* Service Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-900 rounded-2xl p-8 border border-gray-800"
              >
                {/* Service Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <div>
                      <Tag variant="dark" className="bg-blue-900 text-blue-300 text-xs mb-2">
                        Development
                      </Tag>
                      <h3 className="text-2xl font-bold text-white font-dm-sans">
                        Full Website Sprint
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Service Description */}
                <p className="text-gray-300 text-base leading-relaxed mb-6 font-dm-sans">
                  By streamlining the process and focusing on key milestones, we ensure your website is ready to go live quickly, without sacrificing quality.
                </p>

                {/* Pricing and Duration */}
                <div className="flex gap-3 mb-6">
                  <Tag variant="dark" className="bg-gray-800 text-white">
                    $2500 / Project
                  </Tag>
                  <Tag variant="dark" className="bg-gray-800 text-white">
                    2-3 Week
                  </Tag>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-300 font-dm-sans">Design + Framer Development</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-300 font-dm-sans">Interactive Elements</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

