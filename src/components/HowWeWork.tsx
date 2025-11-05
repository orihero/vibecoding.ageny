'use client';

import React, { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import Pill from './ui/Pill';
import { StickyScroll } from './ui/StickScroll';

export default function HowWeWork() {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  
  const processStages = [
    {
      id: 1,
      title: "Kickoff",
      description: "The kickoff stage is where everything begins. We align with you to understand your goals, vision, and expectations. Through in-depth discussions and thorough research, we establish a solid foundation for your project's success. This phase involves stakeholder interviews, requirement gathering, and initial project scoping to ensure we're perfectly aligned with your vision.",
      actions: ["Comprehensive Consultation", "Project Roadmap", "Stakeholder Interviews", "Requirement Analysis"],
      icon: "mdi:rocket-launch"
    },
    {
      id: 2,
      title: "Planning",
      description: "We create a detailed roadmap and strategy based on your requirements and market analysis. Our planning phase involves comprehensive research, competitive analysis, and the development of a strategic approach that positions your project for maximum impact. We establish clear milestones, timelines, and success metrics.",
      actions: ["Strategy Development", "Timeline Creation", "Market Research", "Competitive Analysis", "Resource Planning"],
      icon: "mdi:clipboard-text"
    },
    {
      id: 3,
      title: "Development",
      description: "Our team brings your vision to life with cutting-edge technology and best practices. We follow agile methodologies, ensuring regular communication and iterative improvements. Our development process includes rigorous testing, code reviews, and continuous integration to deliver high-quality, scalable solutions.",
      actions: ["Code Implementation", "Quality Assurance", "Testing & Debugging", "Performance Optimization", "Security Audits"],
      icon: "mdi:lightning-bolt"
    },
    {
      id: 4,
      title: "Launch",
      description: "We ensure a smooth launch with comprehensive testing and deployment strategies. Our launch phase includes final quality assurance, user acceptance testing, deployment automation, and post-launch monitoring. We provide ongoing support to ensure your project's continued success.",
      actions: ["Final Testing", "Go Live", "Performance Monitoring", "User Training", "Post-Launch Support"],
      icon: "mdi:target"
    }
  ];

  // Transform processStages into the format expected by StickyScroll
  const stickyContent = processStages.map((stage) => ({
    title: stage.title,
    description: stage.description,
    actions: stage.actions,
    icon: stage.icon,
    stageNumber: stage.id
  }));

  // Scroll logic moved from StickScroll component
  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end start"],
  });
  const cardLength = stickyContent.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = stickyContent.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0,
    );
    setActiveCard(closestBreakpointIndex);
  });

  return (
    <section className="relative bg-black py-20 px-4 sm:px-6 lg:px-8 overflow-visible">
      <div className="w-full mx-auto relative z-10" ref={ref}>
        {/* Section Tag */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-6">
            <Pill>• How We Work?</Pill>
          </div>
        </div>

        {/* Sticky Scroll Component with Title and Description */}
        <div className="relative">
          <StickyScroll
            content={stickyContent}
            contentClassName="bg-gradient-to-br from-gray-900 to-blue-900"
            title="We Simplify The Journey From Design To Launch."
            description="We make it easy to bring your ideas to life, guiding you from concept to a fully launched product."
            activeCard={activeCard}
          />
        </div>
      </div>
    </section>
  );
}