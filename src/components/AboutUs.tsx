import Button3D from './ui/Button3D';
import Pill from './ui/Pill';
import ImageContainer from './ui/ImageContainer';
import Divider from './ui/Divider';

export default function AboutUs() {
  return (
    <section className="py-20 bg-black relative">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0">
        <Divider variant="gradient" />
      </div>
      
      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <Divider variant="gradient" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Image */}
          <div className="relative">
            <ImageContainer>
              {/* Main image placeholder - woman with laptop */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex items-center justify-center rounded-2xl">
                {/* Simulated woman with laptop scene */}
                <div className="relative w-80 h-60">
                  {/* Woman silhouette */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-20 h-32 bg-gray-500 rounded-full"></div>
                  
                  {/* First laptop */}
                  <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-24 h-16 bg-gray-600 rounded-sm">
                    <div className="w-full h-full bg-gray-500 rounded-sm flex items-center justify-center">
                      <div className="w-6 h-6 bg-blue-400 rounded"></div>
                    </div>
                  </div>
                  
                  {/* Second laptop */}
                  <div className="absolute top-20 left-1/2 transform translate-x-8 w-20 h-12 bg-gray-600 rounded-sm">
                    <div className="w-full h-full bg-gray-500 rounded-sm"></div>
                  </div>
                  
                  {/* Table surface */}
                  <div className="absolute top-28 left-1/2 transform -translate-x-1/2 w-40 h-2 bg-gray-600 rounded"></div>
                </div>
              </div>
            </ImageContainer>
          </div>

          {/* Right Section - Content */}
          <div className="text-white">
            {/* About Landin tag */}
            <div className="mb-6">
              <Pill>About Landin</Pill>
            </div>

            {/* Main headings */}
            <div className="mb-8">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight font-dm-sans font-light">
                Building Stronger Brands
              </h2>
              <h3 className="text-5xl md:text-6xl font-bold text-gray-400 mb-6 leading-tight font-dm-sans font-light">
                Creating Impressions!
              </h3>
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-lg text-gray-300 mb-4 font-dm-sans font-light">
                Delivering high-quality, on-demand designs with precision.
              </p>
              <p className="text-lg text-gray-300 font-dm-sans font-light">
                Elevate your brand effortlessly, one snap at a time.
              </p>
            </div>

            {/* Key features with checkmarks */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <span className="text-gray-300 font-dm-sans font-light">From $0 to $500,000 in revenue.</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <span className="text-gray-300 font-dm-sans font-light">47% growth in new customers.</span>
              </div>
            </div>

            {/* CTA Button and Rating */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <Button3D variant="blue">
                View About Landin
              </Button3D>
              
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 bg-white rounded-sm"></div>
                  ))}
                </div>
                <span className="text-gray-300 text-sm font-dm-sans font-light">200+ Agencies Rated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}