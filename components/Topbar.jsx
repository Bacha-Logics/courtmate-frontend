"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Topbar({ onMenuClick, sidebarOpen, isMobile }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    // Format the current date
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    setCurrentDate(formattedDate);
  }, []);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      // Clear auth tokens/storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('userPhone');
      sessionStorage.clear();
      
      // Redirect to login
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  const getPageTitle = () => {
    const path = pathname?.split('/')[1] || 'dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3">
        <div className="flex items-center justify-between">
          {/* Left Side - Menu Button (mobile) and Logo/Title */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={onMenuClick}
                className="flex items-center justify-center w-9 h-9 bg-white rounded-lg border border-gray-200 text-[#1e3c5c] hover:bg-[#1e3c5c] hover:text-white transition-all duration-200 touch-manipulation"
                aria-label={sidebarOpen ? "Close menu" : "Open menu"}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {sidebarOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            )}

            {/* Logo - Hidden on mobile when menu is open? No, keep it */}
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-[#1e3c5c] rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 bg-[#c49a6c] rounded-full border-2 border-white"></div>
            </div>

            {/* Title and Welcome - Hidden on very small screens? No, keep it but adjust text */}
            <div className="min-w-0"> {/* Allows truncation if needed */}
              <h1 className="text-base sm:text-lg lg:text-2xl xl:text-3xl font-serif font-bold text-[#1e3c5c] leading-tight truncate">
                {getPageTitle()}
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1">
                <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 text-[#c49a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span className="truncate">Welcome back</span>
              </p>
            </div>
          </div>

          {/* Right Side - Date and Sign Out Button */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
            {/* Date - Hidden on mobile, shown on tablet and up */}
            <div className="hidden sm:flex items-center gap-1 sm:gap-2 text-xs lg:text-sm bg-[#f8f5f0] px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg">
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-600 truncate max-w-[150px] lg:max-w-none">{currentDate}</span>
            </div>

            {/* Sign Out Button - Responsive sizing */}
            <button
              onClick={handleLogout}
              disabled={logoutLoading}
              className="inline-flex items-center justify-center px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 bg-[#1e3c5c] hover:bg-[#2a4a70] text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-xs sm:text-sm touch-manipulation min-w-[44px] sm:min-w-auto"
              aria-label="Sign out"
            >
              {logoutLoading ? (
                <>
                  <svg className="animate-spin h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="ml-1 hidden xs:inline">Signing out...</span>
                </>
              ) : (
                <>
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="ml-1 hidden xs:inline">Sign Out</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Date - Shows below on mobile only */}
        <div className="sm:hidden mt-2 pt-2 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-[#1e3c5c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-gray-600">{currentDate}</span>
            </div>
            <span className="text-xs text-[#1e3c5c] font-medium">Courtmate</span>
          </div>
        </div>
      </div>
    </header>
  );
}