'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Pill from './ui/Pill';
import Tag from './ui/Tag';
import Button3D from './ui/Button3D';
import { BentoCard, BentoGrid } from './ui/BentoCards';

interface FeatureCardProps {
  title: string;
  description: string;
  isNew?: boolean;
  visual: React.ReactNode;
  buttons?: {
    primary: string;
    secondary?: string;
  };
  className?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  isNew = false,
  visual,
  buttons,
  className
}) => {
  return (
    <BentoCard className={className}>
      {/* Visual Element */}
      <div className="mb-6 h-32 flex items-center justify-center">
        {visual}
      </div>

      {/* Title */}
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-xl font-bold text-white font-dm-sans">
          {title}
        </h3>
        {isNew && (
          <Pill className="bg-blue-600 text-white text-xs px-2 py-1">
            NEW
          </Pill>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-6 font-dm-sans">
        {description}
      </p>

      {/* Action Buttons */}
      {buttons && (
        <div className="flex gap-3 mt-auto">
          <Button3D className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-sm rounded-lg">
            {buttons.primary}
          </Button3D>
          {buttons.secondary && (
            <Button3D className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 text-sm rounded-lg border border-gray-700">
              {buttons.secondary}
            </Button3D>
          )}
        </div>
      )}
    </BentoCard>
  );
};

// Visual Components
const SubmitUnlimitedVisual = () => (
  <div className="relative">
    <motion.div
      animate={{
        scale: [1, 1.05, 1],
        rotateY: [0, 5, 0]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-xl shadow-2xl shadow-blue-500/30"
    >
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
        <span className="text-white font-bold">Next</span>
      </div>
    </motion.div>
  </div>
);

const RequestsRevisionsVisual = () => (
  <div className="relative">
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotateX: [0, 5, 0]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="w-20 h-32 bg-gray-800 rounded-2xl p-3 shadow-2xl"
    >
      <div className="bg-gray-900 rounded-lg h-full p-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-black rounded p-1 flex items-center justify-center">
            <span className="text-white text-xs font-bold">F</span>
          </div>
          <div className="bg-blue-600 rounded p-1 flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
        </div>
      </div>
      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-3xl blur-xl -z-10"></div>
    </motion.div>
  </div>
);

const QuickTurnaroundVisual = () => (
  <div className="relative">
    <motion.div
      animate={{
        opacity: [0.7, 1, 0.7]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="text-5xl font-bold text-white font-mono tracking-wider"
      style={{
        textShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
        filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))'
      }}
    >
      100.000
    </motion.div>
    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-lg blur-sm -z-10"></div>
    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full animate-pulse"></div>
    <div className="absolute -top-2 -left-2 w-4 h-4 bg-purple-500 rounded-full animate-pulse delay-1000"></div>
  </div>
);

const PublishSecondsVisual = () => (
  <div className="relative">
    <div className="w-32 h-20 bg-gray-800 rounded-lg p-2 shadow-2xl">
      <div className="bg-gray-900 rounded h-full p-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="bg-gray-700 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Play
          </div>
          <div className="bg-gray-700 text-white px-2 py-1 rounded text-xs">
            Invite
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold"
          >
            Publish
          </motion.div>
        </div>
      </div>
    </div>
  </div>
);

const WorryFreeVisual = () => (
  <div className="relative">
    <div className="relative">
      <motion.div
        animate={{
          rotate: [0, 360]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0"
      >
        <div className="w-20 h-20 border-2 border-purple-500 rounded-full absolute -top-4 -left-4 opacity-60"></div>
      </motion.div>
      <motion.div
        animate={{
          rotate: [360, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0"
      >
        <div className="w-16 h-16 border-2 border-blue-500 rounded-full absolute -bottom-4 -right-4 opacity-60"></div>
      </motion.div>
      <div className="text-4xl font-bold text-white font-dm-sans relative z-10" style={{
        textShadow: '0 0 20px rgba(255, 255, 255, 0.3)'
      }}>
        References
      </div>
    </div>
  </div>
);

export default function Features() {
  const features = [
    {
      title: "Submit Unlimited Requests",
      description: "Enjoy the freedom to submit unlimited requests without any restrictions. Whether you need design tweaks, we're here to assist you at every step.",
      visual: <SubmitUnlimitedVisual />,
      buttons: {
        primary: "Book an Appointment",
        secondary: "What is Landin?"
      },
      className: "md:col-span-4"
    },
    {
      title: "Requests & Revisions",
      description: "Our process includes multiple rounds of requests and revisions, ensuring that your feedback is incorporated and that the final product meets your expectations.",
      isNew: true,
      visual: <RequestsRevisionsVisual />,
      className: "md:col-span-2"
    },
    {
      title: "Quick Turnaround",
      description: "We prioritize efficiency without compromising quality.",
      isNew: true,
      visual: <QuickTurnaroundVisual />,
      className: "md:col-span-2"
    },
    {
      title: "Publish in Seconds",
      description: "Publish your site in seconds with our streamlined process.",
      visual: <PublishSecondsVisual />,
      className: "md:col-span-2"
    },
    {
      title: "Worry Free Pricing",
      description: "Whether you're just starting or scaling up, our flexible pricing plans are designed to fit your needs and budget, so you can get started without any financial stress.",
      isNew: true,
      visual: <WorryFreeVisual />,
      className: "md:col-span-2"
    }
  ];

  return (
    <section className="relative bg-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-20">
          {/* Section Tag */}
          <div className="mb-8">
            <div className="inline-flex items-center">
              <Pill>• Landin Benefits</Pill>
            </div>
          </div>

          {/* Main Title */}
          <div className="mb-8">
            <h2 className="text-4xl md:text-6xl font-bold text-white font-dm-sans leading-tight mb-4">
              We Just Don&apos;t Design, We Build.
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 font-dm-sans">
              If You Can Dream It, We Can Play It!
            </p>
          </div>

          {/* Benefit Pills Grid */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 max-w-4xl">
              {[
                "Enhanced UX",
                "Boosted Conversions",
                "Fast Loading",
                "SEO Optimized",
                "Customizable",
                "Scalable",
                "Increased Engagement",
                "Expandable",
                "Secure",
                "User-Friendly"
              ].map((benefit, index) => (
                <Tag
                  key={index}
                  variant="gray"
                >
                  {benefit}
                </Tag>
              ))}
              <Tag className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-bold cursor-pointer transition-colors duration-200">
                Contact Now
              </Tag>
            </div>
          </div>
        </div>

        {/* Features Bento Grid */}
        <BentoGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              isNew={feature.isNew}
              visual={feature.visual}
              buttons={feature.buttons}
              className={feature.className}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
