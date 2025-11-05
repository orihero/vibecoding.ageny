'use client';

interface InfiniteSliderProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number;
  className?: string;
}

export default function InfiniteSlider({ 
  children, 
  direction = 'left',
  speed = 20,
  className = ''
}: InfiniteSliderProps) {
  const animationDirection = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';
  
  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      style={{
        maskImage: 'linear-gradient(90deg, transparent 0%, black 20%, black 80%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 20%, black 80%, transparent 100%)'
      }}
    >
      {/* Scrolling content */}
      <div 
        className={`flex items-center whitespace-nowrap ${animationDirection}`}
        style={{
          animationDuration: `${speed}s`
        }}
      >
        <div className="flex items-center space-x-6 mr-6">
          {children}
        </div>
        <div className="flex items-center space-x-6 mr-6">
          {children}
        </div>
        <div className="flex items-center space-x-6">
          {children}
        </div>
      </div>
    </div>
  );
}
