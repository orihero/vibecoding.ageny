"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import ProcessCard from "./ProcessCard";

interface ProcessStage {
  title: string;
  description: string;
  actions: string[];
  icon: string;
  stageNumber: number;
}

export const StickyScroll = ({
  content,
  contentClassName,
  title,
  description,
  activeCard,
}: {
  content: ProcessStage[];
  contentClassName?: string;
  title?: string;
  description?: string;
  activeCard: number;
}) => {

  return (
    <div
      className="relative flex min-h-[30rem] justify-center space-x-10 overflow-y-auto rounded-md p-10 bg-black scrollbar-hide"
    >
      <div className="relative flex items-start px-4">
        <div className="max-w-2xl">
          {/* Title and Description with Parallax Effect */}
          {(title || description) && (
            <div className="mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-left"
              >
                {title && (
                  <h2 className="text-4xl md:text-5xl font-light text-white leading-tight font-dm-sans mb-6">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="text-lg text-gray-300 font-dm-sans max-w-2xl">
                    {description}
                  </p>
                )}
              </motion.div>
            </div>
          )}
          
          {content.map((item, index) => (
            <div key={item.title + index} className="my-20">
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                transition={{ duration: 0.3 }}
              >
                <ProcessCard
                  title={item.title}
                  description={item.description}
                  actions={item.actions}
                  icon={item.icon}
                  stageNumber={item.stageNumber}
                  isActive={activeCard === index}
                />
              </motion.div>
            </div>
          ))}
          {/* <div className="h-40" /> */}
        </div>
      </div>
      <div
        className={cn(
          "sticky top-10  h-80 w-100 rounded-md lg:block",
          contentClassName,
        )}
      >
        {/* Static content for the right side - you can customize this */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-blue-900 rounded-md flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-4xl font-bold mb-2">{activeCard + 1}</div>
            <div className="text-sm opacity-80">Active Stage</div>
          </div>
        </div>
      </div>
    </div>
  );
};
