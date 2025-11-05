'use client';

interface PillProps {
    children: React.ReactNode;
    className?: string;
}

export default function Pill({ children, className = '' }: PillProps) {
    return (
        <div
            className={`relative inline-block pl-9 px-6 py-2 rounded-lg text-sm font-light font-dm-sans ${className}`}
            style={{
                border: '1px solid rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(2.5px)',
                background: 'linear-gradient(0.074deg, rgba(0, 85, 255, 0.08) 0%, rgba(153, 153, 153, 0.1) 100%)',
                borderRadius: '10px'
            }}
        >
            <div
                className="absolute top-1/2 left-[16px] w-2 h-2 rounded-full"
                style={{
                    backgroundColor: 'rgb(255, 255, 255)',
                    border: '1px solid rgba(255, 255, 255, 0.5)',
                    borderRadius: '30px',
                    transform: 'translateY(-50%)'
                }}
            ></div>
            <span className="text-white font-extralight text-base">{children}</span>
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                    background: 'linear-gradient(90deg, rgba(0, 85, 255, 0) 0%, rgb(0, 85, 255) 50%, rgba(0, 85, 255, 0) 100%)'
                }}
            ></div>
        </div>
    );
}
