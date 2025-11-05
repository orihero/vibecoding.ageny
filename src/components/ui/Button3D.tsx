'use client';

interface Button3DProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'blue' | 'white';
}

export default function Button3D({ 
  children, 
  onClick, 
  className = '', 
  variant = 'blue' 
}: Button3DProps) {
  const baseClasses = "relative px-8 py-4 rounded-lg font-medium transition-all duration-300 font-dm-sans font-light";
  
  const variantClasses = {
    blue: "bg-blue-500 text-white hover:bg-blue-600",
    white: "bg-white text-black hover:bg-gray-100"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        border: '3px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '10px',
        boxShadow: variant === 'blue' 
          ? 'rgba(0, 85, 255, 0.5) 0px 8px 40px 0px, rgba(255, 255, 255, 0) 0px 0px 10px 1px inset, rgba(0, 85, 255, 0.12) 0px 0px 0px 1px'
          : '0 0 0 1px #ffffff, 0 0 0 2px #e5e7eb, 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}
    >
      {children}
    </button>
  );
}
