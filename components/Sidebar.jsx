"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar({ onClose, isMobile: propIsMobile }) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Use prop isMobile if provided, otherwise use local state
  const mobile = propIsMobile !== undefined ? propIsMobile : isMobile;

  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      name: "Reminders",
      href: "/reminders",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
    },
    {
      name: "Cases",
      href: "/cases",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      name: "Hearings",
      href: "/hearings",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: "Clients",
      href: "/clients",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  const isActive = (href) => pathname === href || pathname?.startsWith(href + "/");

  // Handle link click - close sidebar on mobile
  const handleLinkClick = () => {
    if (mobile && onClose) {
      onClose();
    }
  };

  return (
    <aside className="h-full bg-gradient-to-b from-[#1e2a4a] to-[#0f1a2f] text-white flex flex-col shadow-2xl overflow-y-auto">
      {/* Logo - Responsive padding */}
      <div className="p-4 sm:p-5 md:p-6 border-b border-white/10">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Logo - Scales of Justice - Responsive sizing */}
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            {/* Decorative element - Responsive sizing */}
            <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#c49a6c] rounded-full border-2 border-[#1e2a4a]"></div>
          </div>
          
          {/* Text - Courtmate with Your Legal Platform - Responsive text */}
          <div className="min-w-0"> {/* Allows truncation if needed */}
            <h1 className="text-base sm:text-lg md:text-xl font-bold font-serif text-white truncate">Courtmate</h1>
            <p className="text-[10px] sm:text-xs text-gray-400 flex items-center truncate">
              <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 mr-1 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              <span className="truncate">Your Legal Platform</span>
            </p>
          </div>
        </div>
      </div>

      {/* Navigation - Responsive padding and spacing */}
      <nav className="flex-1 px-2 sm:px-2.5 md:px-3 py-4 sm:py-5 md:py-6 space-y-0.5 sm:space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={handleLinkClick}
            className={`
              flex items-center space-x-2 sm:space-x-2.5 md:space-x-3 px-3 sm:px-3.5 md:px-4 py-2.5 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl transition-all duration-200
              ${isActive(item.href)
                ? 'bg-[#2a3a60] text-white shadow-lg'
                : 'text-gray-300 hover:bg-[#2a3a60]/50 hover:text-white'
              }
              touch-manipulation
            `}
          >
            <span className="flex-shrink-0">
              <span className="w-5 h-5 sm:w-5 sm:h-5 md:w-5 md:h-5">{item.icon}</span>
            </span>
            <span className="font-medium text-xs sm:text-sm md:text-sm truncate">{item.name}</span>
            {isActive(item.href) && (
              <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse flex-shrink-0"></span>
            )}
          </Link>
        ))}
      </nav>

      {/* Empty Footer - Minimal padding */}
      <div className="p-3 sm:p-4 md:p-6"></div>
    </aside>
  );
}