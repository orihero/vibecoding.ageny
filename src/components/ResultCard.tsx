'use client';

import Divider from './ui/Divider';
import ImageContainer from './ui/ImageContainer';
import Tag from './ui/Tag';

interface ResultCardProps {
  title: string;
  client: string;
  description: string;
  metrics: string[];
  image: string;
  hasCheckmark?: boolean;
}

export default function ResultCard({
  title,
  client,
  description,
  metrics,
  image,
  hasCheckmark = false
}: ResultCardProps) {
  return (
    <div className="relative w-[460px] flex-shrink-0">
      {/* ImageContainer as background */}
      <ImageContainer showGlow={false} className="h-96">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
      </ImageContainer>

      {/* Black card overlay positioned on top */}
      <div className="absolute bottom-4 left-4 right-4 bg-black/95 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/30 z-0 h-[252px]">
        {/* Title with optional checkmark */}
        <div className="flex items-center mb-3">
          {hasCheckmark && (
            <svg className="w-6 h-6 text-white mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
          <h3 className="text-3xl font-bold text-white font-dm-sans">{title}</h3>
        </div>

        {/* Client */}
        <div className="mb-3">
          <span className="text-white text-lg font-medium font-dm-sans">{client}</span>
        </div>

        {/* Divider */}
        <div className="w-1/2 h-px mb-4">
          <Divider variant="gradient" gradient="linear-gradient(90deg, rgba(51, 51, 51, 0.28) 0%, rgba(51, 51, 51, 1) 50%, rgba(51, 51, 51, 0.28) 100%)" />
        </div>

        {/* Description - Two lines with ellipsis */}
        <p
          className="text-[#9c9c9c] text-base mb-4 font-dm-sans line-clamp-2">
          {description}
        </p>

        {/* Metrics using Tag component with gradient */}
        <div className="flex flex-wrap gap-2">
          {metrics.map((metric, index) => (
            <span
              key={index}
              className="inline-block px-4 py-2 text-sm font-medium font-dm-sans"
              style={{
                background: 'linear-gradient(-7.64deg, rgba(255, 255, 255, 0.05) 0%, rgba(97, 97, 97, 0.09) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '10px',
                backdropFilter: 'blur(2.5px)',
                color: 'rgba(255, 255, 255, 0.6)'
              }}
            >
              {metric}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
