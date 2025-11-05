'use client';

import { Icon } from '@iconify/react';
import Tag from './Tag';

interface ProcessCardProps {
  title: string;
  description: string;
  actions: string[];
  icon: string;
  stageNumber: number;
  isActive?: boolean;
}

export default function ProcessCard({ 
  title, 
  description, 
  actions, 
  icon, 
  stageNumber,
  isActive = false 
}: ProcessCardProps) {
  return (
    <div className={`relative p-6 rounded-2xl border transition-all duration-300 ${
      isActive
        ? 'bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-blue-500/30 shadow-lg shadow-blue-500/10'
        : 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5'
    }`}>
      {/* Stage Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gray-800/50 border border-gray-600/30">
            <Icon 
              icon={icon} 
              className="w-6 h-6 text-white" 
            />
          </div>
          <h3 className="text-xl font-semibold text-white font-dm-sans">
            {title}
          </h3>
        </div>
        <Tag variant="blue">
          Stage {stageNumber}
        </Tag>
      </div>

      {/* Stage Description */}
      <div className="mb-4">
        <p className="text-gray-300 font-dm-sans leading-relaxed text-base">
          {description}
        </p>
      </div>

      {/* Action Tags */}
      <div className="flex flex-wrap gap-2">
        {actions.map((action, actionIndex) => (
          <Tag key={actionIndex} variant="gray">
            {action}
          </Tag>
        ))}
      </div>
    </div>
  );
}
