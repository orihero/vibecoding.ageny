'use client';

interface ImageContainerProps {
  children: React.ReactNode;
  className?: string;
  showGlow?: boolean;
}

export default function ImageContainer({ 
  children, 
  className = '', 
  showGlow = true 
}: ImageContainerProps) {
  return (
    <div className={`relative w-full h-[500px] ${className}`}>
      {/* Blue glow effect behind the image - positioned first so it's behind */}
      {showGlow && (
        <div 
          className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-96 h-40 rounded-full"
          style={{
            backgroundColor: 'rgb(0, 85, 255)',
            filter: 'blur(40px)',
            opacity: 0.6
          }}
        ></div>
      )}
      
      {/* 3D Border Structure - from outer to inner */}
      <div 
        className="relative w-full h-full rounded-3xl z-0"
        style={{
          // Outer border: 1px rgba(255,255,255, 0.05)
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '30px',
          // 6px width black div (padding creates the black space)
          padding: '6px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)'
        }}
      >
        {/* Inner container with inner border */}
        <div 
          className="relative w-full h-full rounded-2xl overflow-hidden"
          style={{
            // Inner border: 1px rgba(255,255,255, 0.05)
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '20px',
            backgroundColor: 'rgb(8, 8, 8)',
            backdropFilter: 'blur(2px)'
          }}
        >
          {/* Image content */}
          <div className="relative w-full h-full rounded-xl overflow-hidden">
            {children}
          </div>
          
          {/* Blue line at bottom */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, rgba(0, 85, 255, 0) 0%, rgb(0, 85, 255) 50%, rgba(0, 85, 255, 0) 100%)'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
