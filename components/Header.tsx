
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#1A2A4F] text-white sticky top-0 z-50 w-full">
      <div className="w-full max-w-none">
        <div className="flex items-center justify-between h-16 sm:h-20 px-2 sm:px-4 lg:px-6">
          {/* Logo */}
          <div className="flex-shrink-0 min-w-0">
            <Link href="/" className="font-['Pacifico'] text-xs sm:text-lg md:text-xl lg:text-2xl font-bold text-[#F7A5A5] hover:text-white transition-colors whitespace-nowrap">
              أكاديمية هدى
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 rtl:space-x-reverse">
            <Link href="/" className="text-sm lg:text-base hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap">
              الرئيسية
            </Link>
            <Link href="/about" className="text-sm lg:text-base hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap">
              من نحن
            </Link>
            <Link href="/services" className="text-sm lg:text-base hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap">
              خدماتنا
            </Link>
            <Link href="/blog" className="text-sm lg:text-base hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap">
              المدونة
            </Link>
            <Link href="/contact" className="text-sm lg:text-base hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap">
              تواصل معنا
            </Link>
          </nav>

          {/* Desktop Contact Info */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 rtl:space-x-reverse text-xs flex-shrink-0">
            <div className="flex items-center space-x-2 rtl:space-x-reverse whitespace-nowrap">
              <i className="ri-map-pin-line text-[#F7A5A5]"></i>
              <span>اليمن</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse whitespace-nowrap">
              <i className="ri-phone-line text-[#F7A5A5]"></i>
              <span>772022499</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center text-white hover:text-[#F7A5A5] transition-colors flex-shrink-0"
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-base`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 w-full ${isMenuOpen ? 'max-h-96 pb-3' : 'max-h-0'}`}>
          <nav className="flex flex-col w-full">
            <Link 
              href="/" 
              className="text-xs text-center py-2 hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap"
              onClick={() => setIsMenuOpen(false)}
            >
              الرئيسية
            </Link>
            <Link 
              href="/about" 
              className="text-xs text-center py-2 hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap"
              onClick={() => setIsMenuOpen(false)}
            >
              من نحن
            </Link>
            <Link 
              href="/services" 
              className="text-xs text-center py-2 hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap"
              onClick={() => setIsMenuOpen(false)}
            >
              خدماتنا
            </Link>
            <Link 
              href="/blog" 
              className="text-xs text-center py-2 hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap"
              onClick={() => setIsMenuOpen(false)}
            >
              المدونة
            </Link>
            <Link 
              href="/contact" 
              className="text-xs text-center py-2 hover:text-[#F7A5A5] transition-colors font-medium whitespace-nowrap"
              onClick={() => setIsMenuOpen(false)}
            >
              تواصل معنا
            </Link>
            
            {/* Mobile Contact Info */}
            <div className="flex flex-col items-center space-y-1 pt-2 border-t border-white/20 mx-2">
              <div className="flex items-center space-x-1 rtl:space-x-reverse text-xs whitespace-nowrap">
                <i className="ri-map-pin-line text-[#F7A5A5] w-3 h-3 flex items-center justify-center"></i>
                <span>اليمن</span>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse text-xs whitespace-nowrap">
                <i className="ri-phone-line text-[#F7A5A5] w-3 h-3 flex items-center justify-center"></i>
                <span>772022499</span>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
