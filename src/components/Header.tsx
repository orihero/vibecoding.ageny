'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button3D from './ui/Button3D';
import Divider from './ui/Divider';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show header when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', throttledHandleScroll);
  }, [lastScrollY]);

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-[9999] bg-black/20 backdrop-blur-md border-b border-gray-600"
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            {/* Abstract Logo */}
            <div className="flex items-center space-x-1">
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
            </div>
            
            {/* Gradient Divider */}
            <div className="gradient-divider mx-6"></div>
          </div>

          {/* Desktop Navigation - Left Aligned */}
          <nav className="hidden md:flex items-center space-x-8 ml-0">
            <Link href="/" className="nav-link font-dm-sans">
              Home
            </Link>
            <Link href="/about" className="nav-link font-dm-sans">
              About
            </Link>
            <Link href="/portfolio" className="nav-link font-dm-sans">
              Portfolio
            </Link>
            <Link href="/contact" className="nav-link font-dm-sans">
              Contact
            </Link>
            <Link href="/faq" className="nav-link font-dm-sans">
              FAQ
            </Link>
          </nav>

          {/* CTA Button - Right Aligned */}
          <div className="hidden md:flex items-center ml-auto">
            <Link href="/contact">
              <Button3D variant="blue" className="px-6 py-3">
                Get In Touch
              </Button3D>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blue-300 focus:outline-none focus:text-blue-300"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/90 backdrop-blur-md border-t border-gray-700">
              <Link
                href="/"
                className="block px-3 py-2 nav-link font-dm-sans"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 nav-link font-dm-sans"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/portfolio"
                className="block px-3 py-2 nav-link font-dm-sans"
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 nav-link font-dm-sans"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/faq"
                className="block px-3 py-2 nav-link font-dm-sans"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </Link>
              <div className="pt-4">
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button3D variant="blue" className="w-full text-center">
                    Get In Touch
                  </Button3D>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Bottom divider */}
      <Divider variant="solid" color="rgba(255, 255, 255, 0.1)" />
    </header>
  );
}

