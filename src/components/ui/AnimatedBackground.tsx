'use client';

import { useEffect, useState } from 'react';

interface AnimatedBackgroundProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedBackground({ 
  variant = 'primary', 
  children, 
  className = '' 
}: AnimatedBackgroundProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const getGradientClass = () => {
    switch (variant) {
      case 'primary':
        return 'animated-gradient';
      case 'secondary':
        return 'animated-gradient-2';
      case 'tertiary':
        return 'animated-gradient-3';
      default:
        return 'animated-gradient';
    }
  };

  return (
    <div className={`relative overflow-hidden ${getGradientClass()} ${className}`}>
      {/* Mouse-following light effect */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)`,
          transition: 'background 0.3s ease-out',
        }}
      />
      
      {/* Floating particles overlay */}
      <div className="floating-particles absolute inset-0" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
