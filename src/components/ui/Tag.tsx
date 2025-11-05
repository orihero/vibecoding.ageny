'use client';

interface TagProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'blue' | 'gray';
}

export default function Tag({ 
  children, 
  className = '', 
  variant = 'default' 
}: TagProps) {
  const baseClasses = "inline-block px-4 py-2 rounded-lg text-sm font-medium font-dm-sans border";
  
  const variantClasses = {
    default: "bg-gray-800",
    blue: "bg-blue-500 text-white",
    gray: "bg-gradient-to-r from-white/5 to-gray-600/9 border-white/5 text-white/60 backdrop-blur-sm"
  };

  return (
    <span 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        borderRadius: '10px'
      }}
    >
      {children}
    </span>
  );
}
