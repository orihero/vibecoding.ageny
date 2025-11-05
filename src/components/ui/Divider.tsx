'use client';

interface DividerProps {
  className?: string;
  variant?: 'default' | 'gradient' | 'solid';
  color?: string;
  thickness?: number;
  gradient?: string;
}

export default function Divider({ 
  className = '', 
  variant = 'default',
  color = 'rgba(255, 255, 255, 0.1)',
  thickness = 1,
  gradient = 'linear-gradient(90deg, rgba(0, 85, 255, 0) 0%, rgb(0, 85, 255) 50%, rgba(0, 85, 255, 0) 100%)'
}: DividerProps) {
  const baseClasses = "w-full";
  
  const getDividerStyle = () => {
    switch (variant) {
      case 'gradient':
        return {
          height: `${thickness}px`,
          background: gradient
        };
      case 'solid':
        return {
          height: `${thickness}px`,
          backgroundColor: color
        };
      default:
        return {
          height: `${thickness}px`,
          backgroundColor: color
        };
    }
  };

  return (
    <div 
      className={`${baseClasses} ${className}`}
      style={getDividerStyle()}
    />
  );
}
