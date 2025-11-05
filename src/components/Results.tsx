'use client';

import ResultCard from './ResultCard';
import Button3D from './ui/Button3D';
import Pill from './ui/Pill';
import InfiniteSlider from './ui/InfiniteSlider';
import Divider from './ui/Divider';

export default function Results() {
  const results = [
    {
      id: 1,
      title: "London",
      client: "Raven Company Inc",
      tag: null,
      description: "Streamlined operations, reducing costs by with our automation solutions.",
      metrics: ["25% Conversion Rates", "50% Reduced in CPA"],
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&crop=center",
      hasCheckmark: true
    },
    {
      id: 2,
      title: "Manila.",
      client: "Gotham Wonder",
      description: "Boosted customer engagement with a digital presence and targeted campaigns.",
      metrics: ["60% Increased Traffic", "35% Growth in Sales"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 3,
      title: "oslo.",
      client: "Sling Interactive Tech",
      description: "Expanded market reach, tapping into new demographics with a driven approach.",
      metrics: ["20% Market Share", "45% Enhanced Visibility"],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 4,
      title: "Basel",
      client: "Crimson Studio",
      description: "Achieved an increase in sales within six months through a customized strategy.",
      metrics: ["30% Increase in Sales", "40% Boost in Retention"],
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&crop=center",
      hasCheckmark: true
    },
    {
      id: 5,
      title: "Tokyo",
      client: "Neon Dynamics",
      description: "Revolutionized user experience with cutting-edge interface design and seamless integration.",
      metrics: ["80% User Satisfaction", "45% Faster Load Times"],
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 6,
      title: "Paris",
      client: "Luxe Brands",
      description: "Elevated brand presence through sophisticated design and strategic positioning.",
      metrics: ["70% Brand Recognition", "55% Premium Conversions"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 7,
      title: "Sydney",
      client: "Ocean Tech",
      description: "Optimized digital infrastructure for maximum performance and scalability.",
      metrics: ["90% Uptime", "60% Cost Reduction"],
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&crop=center",
      hasCheckmark: true
    },
    {
      id: 8,
      title: "Berlin",
      client: "Urban Solutions",
      description: "Pioneered smart city solutions with IoT integration and data analytics.",
      metrics: ["40% Energy Savings", "65% Efficiency Gain"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center"
    }
  ];

  return (
    <section className="relative bg-black py-20 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0">
        <Divider variant="gradient" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          {/* Wing-like Blue Gradient Triangles */}
          <div className="absolute -left-32 top-1/2 transform -translate-y-1/2 w-64 h-64 opacity-30">
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 85, 255, 0.3) 0%, rgba(0, 85, 255, 0.1) 50%, transparent 100%)',
                clipPath: 'polygon(0% 0%, 100% 50%, 0% 100%)',
                filter: 'blur(20px)'
              }}
            />
          </div>
          <div className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-64 h-64 opacity-30">
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(225deg, rgba(0, 85, 255, 0.3) 0%, rgba(0, 85, 255, 0.1) 50%, transparent 100%)',
                clipPath: 'polygon(100% 0%, 0% 50%, 100% 100%)',
                filter: 'blur(20px)'
              }}
            />
          </div>

          {/* Section Tag */}
          <div className="inline-flex items-center mb-6">
            <Pill>Results</Pill>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl font-extralight text-white mb-6 font-dm-sans leading-tight">
            Projects & Products We&apos;ve Coded
          </h2>

          {/* Description */}
          <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto font-dm-sans">
            At the core of everything we do lies a commitment to delivering measurable outcomes that drive your success.
          </p>

          {/* CTA Button */}
          <Button3D variant="blue">
            Book a 15-min call
          </Button3D>
        </div>

        {/* Results Cards Slider */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          {/* Infinite Slider with Fade In/Out */}
          <InfiniteSlider
            direction="left"
            speed={25}
            className="py-4"
          >
            {results.map((result) => (
              <ResultCard key={result.id} {...result} />
            ))}
          </InfiniteSlider>
        </div>
      </div>

      {/* Multi-layer glow system like Framer */}
      <div className="absolute bottom-0 left-0 right-0 h-32 flex items-center justify-center">
        {/* Primary glow layer - matches Framer glow */}
        <div 
          className="absolute w-full h-full opacity-74"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 85, 255, 0.6) 0%, rgba(0, 85, 255, 0.3) 40%, rgba(0, 85, 255, 0.1) 70%, transparent 100%)',
            filter: 'blur(40px)',
            transform: 'translateX(17px) translateY(4px) rotate(-1.7deg) skewY(1.7deg)',
            willChange: 'transform'
          }}
        />
        
        {/* Secondary glow layer - matches Framer glow */}
        <div 
          className="absolute w-full h-full opacity-74"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 85, 255, 0.5) 0%, rgba(0, 85, 255, 0.25) 50%, rgba(0, 85, 255, 0.05) 80%, transparent 100%)',
            filter: 'blur(35px)',
            transform: 'translateX(-17px) translateY(4px) rotate(-1.7deg) skewX(0.85deg) skewY(0.85deg)',
            willChange: 'transform'
          }}
        />
      </div>

      {/* Centered SVG */}
      <div className="flex justify-center items-center mt-30">
        <svg width="1440" height="97" viewBox="0 0 1440 97" fill="none" id="svg-177258987_1568" className="relative z-0">
          <path d="M1280.45 0H159.546C133.625 0 108.146 6.71721 85.594 19.4967L-9.15527e-05 68H1440L1354.41 19.4967C1331.85 6.71722 1306.38 0 1280.45 0Z" fill="url(#svg-177258987_1568_paint0_linear_763_7)"></path>
          <path d="M159.546 0.5H1280.45C1306.29 0.5 1331.68 7.19483 1354.16 19.9317L1438.1 67.5H1.89644L85.8405 19.9317C108.317 7.19482 133.711 0.5 159.546 0.5Z" stroke="url(#svg-177258987_1568_paint1_linear_763_7)" strokeOpacity="0.1"></path>
          <rect x="-9.15527e-05" y="67" width="1440" height="30" fill="url(#svg-177258987_1568_paint2_linear_763_7)"></rect>
          <rect x="270" width="900" height="1" fill="url(#svg-177258987_1568_paint3_linear_763_7)"></rect>
          <defs>
            <linearGradient id="svg-177258987_1568_paint0_linear_763_7" x1="752.681" y1="-2.71596" x2="754.453" y2="134.209" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0A0A0A"></stop>
              <stop offset="1"></stop>
            </linearGradient>
            <linearGradient id="svg-177258987_1568_paint1_linear_763_7" x1="-0.000105544" y1="46" x2="600.261" y2="755.974" gradientUnits="userSpaceOnUse">
              <stop stopColor="#999999"></stop>
              <stop offset="0.506458" stopColor="white"></stop>
              <stop offset="1" stopColor="#999999"></stop>
            </linearGradient>
            <linearGradient id="svg-177258987_1568_paint2_linear_763_7" x1="720" y1="97" x2="720" y2="67" gradientUnits="userSpaceOnUse">
              <stop></stop>
              <stop offset="1" stopColor="#060606"></stop>
            </linearGradient>
            <linearGradient id="svg-177258987_1568_paint3_linear_763_7" x1="270" y1="0.5" x2="1170" y2="0.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0055FF" stopOpacity="0"></stop>
              <stop offset="0.5" stopColor="#0055FF"></stop>
              <stop offset="1" stopColor="#0055FF" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
